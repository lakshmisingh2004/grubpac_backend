import multer from "multer";
import dotenv from "dotenv";
dotenv.config();

const MAX = (parseInt(process.env.MAX_FILE_SIZE_MB || "10")) * 1024 * 1024;

const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg","image/png","image/gif"];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Only JPG, PNG, GIF allowed"));
  }
  cb(null, true);
};

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

export const upload = multer({ storage, fileFilter, limits: { fileSize: MAX } });
