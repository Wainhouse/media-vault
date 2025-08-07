"use client";

import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isPrivate, setIsPrivate] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleUpload() {
    if (!file) return;

    setUploading(true);
    setMessage("");

    try {
      const contentType = file.type;
      const size = file.size;

      // Step 1: Get presigned URL + DB record
      const res = await fetch("/api/files", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJiZmIwZWRjNS02ZDMxLTRiODQtOWFhMy0yNDRmYTQ5NDc1ZDQiLCJpYXQiOjE3NTQ0Njg3ODUsImV4cCI6MTc1NDQ3MjM4NX0.iTxlqd_dxJrKivldGAV3D-VhYBf4thoEPoB0ig2V_TU`, // TODO: Replace with actual auth
        },
        body: JSON.stringify({ contentType, size, isPrivate }),
      });
      console.error("TAG: res", res);
      const { uploadUrl, file: fileRecord } = await res.json();

      // Step 2: Upload file to S3
      const s3Res = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": contentType,
        },
        body: file,
      });

      if (!s3Res.ok) throw new Error("Failed to upload to S3");

      setMessage("✅ File uploaded successfully!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h2 className="text-2xl font-semibold">Upload a File</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="block w-full text-sm"
      />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isPrivate}
          onChange={(e) => setIsPrivate(e.target.checked)}
        />
        Make file private
      </label>

      <button
        onClick={handleUpload}
        disabled={uploading || !file}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}
