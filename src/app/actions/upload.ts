"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPresignedUploadUrl, ALLOWED_EXTENSIONS, MAX_FILE_SIZE } from "@/lib/s3";
import { nanoid } from "crypto";
import path from "path";

interface UploadUrlInput {
  filename: string;
  mimeType: string;
  size: number;
}

export async function getUploadUrl(input: UploadUrlInput) {
  const session = await auth();
  if (!session) return { error: "Unauthorized" };

  const ext = path.extname(input.filename).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return { error: `File type not allowed. Supported: ${ALLOWED_EXTENSIONS.join(", ")}` };
  }
  if (input.size > MAX_FILE_SIZE) {
    return { error: "File too large. Maximum size is 100MB." };
  }

  const key = `uploads/${session.user.id}/${Date.now()}-${nanoid(8)}${ext}`;

  const uploadUrl = await getPresignedUploadUrl(key, input.mimeType);

  const file = await prisma.uploadedFile.create({
    data: {
      userId: session.user.id,
      filename: key.split("/").pop()!,
      originalName: input.filename,
      mimeType: input.mimeType,
      size: input.size,
      s3Key: key,
      s3Bucket: process.env.S3_BUCKET!,
    },
  });

  return { uploadUrl, fileId: file.id, key };
}
