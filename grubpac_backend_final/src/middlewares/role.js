export const isTeacher = (req, res, next) => {
  if (req.user.role !== "teacher") return res.status(403).json({ message: "Forbidden" });
  next();
};

export const isPrincipal = (req, res, next) => {
  if (req.user.role !== "principal") return res.status(403).json({ message: "Forbidden" });
  next();
};
