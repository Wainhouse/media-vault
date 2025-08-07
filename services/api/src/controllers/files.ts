import { Request, Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import {
  createAndUploadFile,
  fetchUserFiles,
  getDownloadUrlForFile,
  modifyFileVisibility,
  removeFile,
} from "../services/files";

export async function createFile(req: AuthenticatedRequest, res: Response) {
  try {
    const result = await createAndUploadFile(req.userId!, req.body);
    res.status(201).json(result);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: "Failed to create file" });
  }
}

export async function listFiles(req: AuthenticatedRequest, res: Response) {
  try {
    const files = await fetchUserFiles(req.userId!);
    res.json(files);
  } catch {
    res.status(500).json({ error: "Failed to fetch files" });
  }
}

export async function downloadFile(req: AuthenticatedRequest, res: Response) {
  try {
    const { id } = req.params;
    const url = await getDownloadUrlForFile(req.userId!, id);
    res.json({ url });
  } catch (err: any) {
    res.status(err.statusCode || 400).json({ error: err.message });
  }
}

export async function patchFile(req: AuthenticatedRequest, res: Response) {
  try {
    const file = await modifyFileVisibility(
      req.params.id,
      req.userId!,
      req.body.isPrivate
    );
    res.json(file);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteFile(req: AuthenticatedRequest, res: Response) {
  try {
    await removeFile(req.params.id, req.userId!);
    res.status(204).send();
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}
