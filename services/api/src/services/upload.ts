import { generateUploadUrl } from "../lib/s3";
import { randomUUID } from "crypto";

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "video/mp4",
];

const MAX_FILE_SIZE_MB = 10; // optionally used later

export async function handleUploadUrl(userId: string, contentType: string) {
  if (!ALLOWED_MIME_TYPES.includes(contentType)) {
    throw new Error("Invalid contentType");
  }

  const key = `uploads/${userId}/${randomUUID()}.png`; // dynamic extension optional
  const url = await generateUploadUrl(key, contentType);

  return { url, key };
}
