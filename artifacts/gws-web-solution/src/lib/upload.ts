import type { UploadUrlRequest, UploadUrlResponse } from "@workspace/api-client-react";

export async function requestUploadUrl(data: UploadUrlRequest): Promise<UploadUrlResponse> {
  const res = await fetch(`${import.meta.env.BASE_URL}api/storage/uploads/request-url`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error || `Upload URL request failed (${res.status})`);
  }
  return (await res.json()) as UploadUrlResponse;
}

export async function uploadFile(file: File): Promise<string> {
  const req: UploadUrlRequest = {
    name: file.name,
    size: file.size,
    contentType: file.type || "application/octet-stream",
  };

  const { uploadURL, objectPath } = await requestUploadUrl(req);

  await fetch(uploadURL, {
    method: "PUT",
    headers: {
      "Content-Type": req.contentType,
    },
    body: file,
  });

  return objectPath;
}
