import express from "express";
import {
  uploadContent,
  approveContent,
  rejectContent,
  getLiveContent,
  getPending,
  getMyContent
} from "../controllers/contentController.js";

import { auth } from "../middlewares/auth.js";
import { isTeacher, isPrincipal } from "../middlewares/role.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.post("/upload", auth, isTeacher, upload.single("file"), uploadContent);
router.get("/my", auth, isTeacher, getMyContent);

router.get("/pending", auth, isPrincipal, getPending);
router.post("/:id/approve", auth, isPrincipal, approveContent);
router.post("/:id/reject", auth, isPrincipal, rejectContent);

router.get("/live/:teacherId", getLiveContent);

export default router;
