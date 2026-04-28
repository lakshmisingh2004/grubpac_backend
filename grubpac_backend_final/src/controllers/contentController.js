import Content from "../models/content.js";

export const uploadContent = async (req, res, next) => {
  try {
    const { title, subject, description, start_time, end_time, duration } = req.body;
    if (!title || !subject || !req.file) {
      return res.status(400).json({ message: "Title, subject, file required" });
    }
    const content = await Content.create({
      title,
      description,
      subject,
      file_path: req.file.path,
      file_type: req.file.mimetype,
      file_size: req.file.size,
      status: "pending",
      start_time,
      end_time,
      duration,
      uploaded_by: req.user.id,
    });
    res.json(content);
  } catch (e) { next(e); }
};

export const getMyContent = async (req, res, next) => {
  try {
    const list = await Content.findAll({ where: { uploaded_by: req.user.id } });
    res.json(list);
  } catch (e) { next(e); }
};

export const getPending = async (req, res, next) => {
  try {
    const list = await Content.findAll({ where: { status: "pending" } });
    res.json(list);
  } catch (e) { next(e); }
};

export const approveContent = async (req, res, next) => {
  try {
    const content = await Content.findByPk(req.params.id);
    if (!content) return res.status(404).json({ message: "Not found" });
    content.status = "approved";
    content.approved_by = req.user.id;
    content.approved_at = new Date();
    await content.save();
    res.json({ message: "Approved" });
  } catch (e) { next(e); }
};

export const rejectContent = async (req, res, next) => {
  try {
    const content = await Content.findByPk(req.params.id);
    if (!content) return res.status(404).json({ message: "Not found" });
    if (!req.body.reason) return res.status(400).json({ message: "Reason required" });
    content.status = "rejected";
    content.rejection_reason = req.body.reason;
    await content.save();
    res.json({ message: "Rejected" });
  } catch (e) { next(e); }
};

export const getLiveContent = async (req, res, next) => {
  try {
    const { teacherId } = req.params;
    const { subject } = req.query;
    const contents = await Content.findAll({
      where: {
        status: "approved",
        uploaded_by: teacherId,
      },
      order: [["createdAt","ASC"]],
    });

    const now = new Date();
    let active = contents.filter(c =>
      c.start_time && c.end_time &&
      now >= new Date(c.start_time) && now <= new Date(c.end_time)
    );

    if (subject) {
      active = active.filter(c => c.subject.toLowerCase() === subject.toLowerCase());
    }

    if (active.length === 0) {
      return res.json({ message: "No content available" });
    }

    // group by subject if no subject provided
    if (!subject) {
      const bySubject = {};
      for (const c of active) {
        bySubject[c.subject] = bySubject[c.subject] || [];
        bySubject[c.subject].push(c);
      }
      // pick first subject deterministically
      const firstSubject = Object.keys(bySubject).sort()[0];
      active = bySubject[firstSubject];
    }

    const duration = (active[0].duration || 5) * 60 * 1000;
    const index = Math.floor(Date.now() / duration) % active.length;
    res.json(active[index]);
  } catch (e) { next(e); }
};
