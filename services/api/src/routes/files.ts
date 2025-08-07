import express from "express";
import { requireAuth } from "../middleware/auth";
import {
  createFile,
  listFiles,
  downloadFile,
  patchFile,
  deleteFile,
} from "../controllers/files";

const router = express.Router();

router.post("/", requireAuth, createFile);
router.get("/", requireAuth, listFiles);
router.get("/:id/download", requireAuth, downloadFile);
router.patch("/:id", requireAuth, patchFile);
router.delete("/:id", requireAuth, deleteFile);

export default router;
