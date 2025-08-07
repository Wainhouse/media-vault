import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getUploadUrl } from "../controllers/upload";

const router = Router();

router.get("/upload-url", requireAuth, getUploadUrl);

export default router;
