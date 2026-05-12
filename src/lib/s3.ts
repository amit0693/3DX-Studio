import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({
  region: process.env.S3_REGION ?? "auto",
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.S3_BUCKET!;

export async function getPresignedUploadUrl(
  key: string,
  mimeType: string,
  expiresIn = 300
) {
  const command = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ContentType: mimeType,
  });
  return getSignedUrl(s3, command, { expiresIn });
}

export async function getPresignedDownloadUrl(key: string, expiresIn = 3600) {
  const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
  return getSignedUrl(s3, command, { expiresIn });
}

export async function deleteS3Object(key: string) {
  await s3.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
}

export function getPublicUrl(key: string) {
  return `${process.env.NEXT_PUBLIC_S3_PUBLIC_URL}/${key}`;
}

export const ALLOWED_3D_TYPES = [
  "model/stl",
  "application/octet-stream",
  "model/obj",
  "application/step",
  "application/sla",
];

export const ALLOWED_EXTENSIONS = [".stl", ".obj", ".step", ".stp", ".3mf", ".ply"];

export const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
