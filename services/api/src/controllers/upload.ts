import { Request, Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import { handleUploadUrl } from "../services/upload";

export async function getUploadUrl(req: AuthenticatedRequest, res: Response) {
  try {
    const { contentType } = req.query;

    if (!contentType || typeof contentType !== "string") {
      return res.status(400).json({ error: "Missing contentType" });
    }

    const result = await handleUploadUrl(req.userId!, contentType);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}
