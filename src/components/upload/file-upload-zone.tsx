"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, CheckCircle, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatFileSize } from "@/lib/utils";
import { ALLOWED_EXTENSIONS, MAX_FILE_SIZE } from "@/lib/s3";
import { getUploadUrl } from "@/app/actions/upload";
import { toast } from "@/hooks/use-toast";

interface Props {
  onUploadComplete: (fileId: string) => void;
}

type UploadState = "idle" | "uploading" | "success" | "error";

export function FileUploadZone({ onUploadComplete }: Props) {
  const [state, setState] = useState<UploadState>("idle");
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setError(`Unsupported file type. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}`);
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError(`File too large. Max size: 100MB`);
      return;
    }

    setState("uploading");
    setFileName(file.name);
    setError(null);

    try {
      // Get presigned URL
      const result = await getUploadUrl({
        filename: file.name,
        mimeType: file.type || "application/octet-stream",
        size: file.size,
      });

      if (result.error || !result.uploadUrl || !result.fileId) {
        throw new Error(result.error ?? "Failed to get upload URL");
      }

      // Upload directly to S3
      const xhr = new XMLHttpRequest();
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
      };
      await new Promise<void>((resolve, reject) => {
        xhr.onload = () => xhr.status === 200 ? resolve() : reject(new Error("Upload failed"));
        xhr.onerror = () => reject(new Error("Upload failed"));
        xhr.open("PUT", result.uploadUrl!);
        xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
        xhr.send(file);
      });

      setState("success");
      onUploadComplete(result.fileId);
      toast({ title: "File uploaded successfully!" });
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Upload failed");
      toast({ title: "Upload failed", variant: "destructive" });
    }
  }, [onUploadComplete]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    disabled: state === "uploading" || state === "success",
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors",
          isDragActive && "border-primary bg-primary/5",
          state === "idle" && "border-border hover:border-primary/50 hover:bg-muted/30",
          state === "success" && "border-green-500 bg-green-500/5 cursor-default",
          state === "error" && "border-destructive bg-destructive/5",
          state === "uploading" && "cursor-default"
        )}
      >
        <input {...getInputProps()} />

        {state === "idle" && (
          <>
            <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
            <p className="font-medium mb-1">Drop your 3D file here</p>
            <p className="text-sm text-muted-foreground">or click to browse</p>
            <p className="text-xs text-muted-foreground mt-2">
              Supports: {ALLOWED_EXTENSIONS.join(", ")} · Max 100MB
            </p>
          </>
        )}

        {state === "uploading" && (
          <>
            <File className="h-10 w-10 mx-auto mb-3 text-primary animate-pulse" />
            <p className="font-medium mb-2">{fileName}</p>
            <div className="w-full bg-muted rounded-full h-2 mx-auto max-w-xs">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2">{progress}%</p>
          </>
        )}

        {state === "success" && (
          <>
            <CheckCircle className="h-10 w-10 mx-auto mb-3 text-green-500" />
            <p className="font-medium text-green-600 dark:text-green-400">{fileName}</p>
            <p className="text-sm text-muted-foreground mt-1">File uploaded successfully</p>
          </>
        )}

        {state === "error" && (
          <>
            <AlertCircle className="h-10 w-10 mx-auto mb-3 text-destructive" />
            <p className="font-medium text-destructive">{error}</p>
            <p className="text-sm text-muted-foreground mt-1">Click to try again</p>
          </>
        )}
      </div>
    </div>
  );
}
