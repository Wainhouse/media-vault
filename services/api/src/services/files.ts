import { PrismaClient } from "db";
import { randomUUID } from "crypto";
import {
  generateUploadUrl,
  generateDownloadUrl,
  deleteFromS3,
} from "../lib/s3";

const prisma = new PrismaClient();
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "video/mp4",
];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

export async function createAndUploadFile(userId: string, data: any) {
  const { contentType, size, isPrivate = true } = data;

  if (!contentType || typeof contentType !== "string") {
    throw new Error("Missing contentType");
  }

  if (!ALLOWED_MIME_TYPES.includes(contentType)) {
    throw new Error("Invalid contentType");
  }

  if (!size || typeof size !== "number" || size > MAX_FILE_SIZE_BYTES) {
    throw new Error("File too large or size missing");
  }

  const key = `uploads/${userId}/${randomUUID()}.${contentType.split("/")[1]}`;
  const uploadUrl = await generateUploadUrl(key, contentType);
  const s3Url = `https://${process.env.S3_BUCKET}.s3.${process.env.S3_REGION}.amazonaws.com/${key}`;

  const file = await prisma.file.create({
    data: { userId, key, url: s3Url, mimeType: contentType, size, isPrivate },
  });

  return { uploadUrl, file };
}

export async function fetchUserFiles(userId: string) {
  return prisma.file.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getDownloadUrlForFile(userId: string, fileId: string) {
  const file = await prisma.file.findUnique({ where: { id: fileId } });

  if (!file) {
    const err = new Error("File not found");
    (err as any).statusCode = 404;
    throw err;
  }

  if (file.isPrivate && file.userId !== userId) {
    const err = new Error("Unauthorized");
    (err as any).statusCode = 403;
    throw err;
  }

  return generateDownloadUrl(file.key);
}

export async function modifyFileVisibility(
  id: string,
  userId: string,
  isPrivate: boolean
) {
  const file = await prisma.file.findUnique({ where: { id } });
  if (!file || file.userId !== userId)
    throw new Error("Unauthorized or not found");

  return prisma.file.update({
    where: { id },
    data: { isPrivate },
  });
}

export async function removeFile(id: string, userId: string) {
  const file = await prisma.file.findUnique({ where: { id } });
  if (!file || file.userId !== userId)
    throw new Error("Unauthorized or not found");

  await deleteFromS3(file.key);
  await prisma.file.delete({ where: { id } });
}
