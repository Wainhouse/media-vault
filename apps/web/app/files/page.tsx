"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function FilesPage() {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true); // ✅ added
  const [file, setFile] = useState<File | null>(null);
  const [isPrivate, setIsPrivate] = useState(true);

  useEffect(() => {
    fetchFiles();
  }, []);

  async function fetchFiles() {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await fetch("/api/files", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const { error } = await res.json();
        setError(error || "Failed to fetch files");
        return;
      }

      const data = await res.json();
      setFiles(data);
    } catch {
      setError("Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    if (!file) return alert("Please select a file");

    const token = localStorage.getItem("token");
    setUploading(true);
    setError("");

    try {
      const res = await fetch("/api/files", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contentType: file.type,
          size: file.size,
          isPrivate,
        }),
      });

      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error || "Failed to initiate upload");
      }

      const { uploadUrl } = await res.json();

      const uploadRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": file.type,
        },
        body: file,
      });

      if (!uploadRes.ok) throw new Error("S3 upload failed");

      setFile(null);
      fetchFiles(); // refresh list
    } catch (err: any) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleDownload(id: string) {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`/api/files/${id}/download`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch download URL");

      const { url } = await res.json();
      window.location.href = url;
    } catch (err) {
      console.error(err);
      alert("Download failed");
    }
  }

  async function handleDelete(id: string) {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/files/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setFiles((prev) => prev.filter((f: any) => f.id !== id));
    } else {
      const { error } = await res.json();
      setError(error || "Failed to delete file");
    }
  }

  async function handleToggleVisibility(id: string) {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/files/${id}/toggle`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      const updated = await res.json();
      setFiles((prev: any) =>
        prev.map((f: any) =>
          f.id === id ? { ...f, isPrivate: updated.isPrivate } : f
        )
      );
    } else {
      const { error } = await res.json();
      setError(error || "Failed to toggle visibility");
    }
  }

  return (
    <div className="flex justify-center min-h-screen px-4 py-12 bg-gray-50">
      <div className="flex flex-col max-w-4xl gap-4 mx-auto space-y-12 text-center">
        <h1 className="text-3xl font-bold">📂 Your Files</h1>

        {/* Upload Section */}
        <div className="p-6 space-y-4 bg-white rounded-lg shadow-md">
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full px-3 py-2 border rounded sm:w-auto"
            />
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
              />
              Private
            </label>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="px-4 py-2 text-white bg-blue-600 rounded shadow hover:bg-blue-700"
            >
              {uploading ? "Uploading..." : "Upload"}
            </button>
          </div>
          {file && (
            <p className="text-sm text-center text-gray-500">
              Selected: <span className="font-medium">{file.name}</span>
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <p className="font-medium text-center text-red-500">{error}</p>
        )}

        {/* Files Grid */}
        {files.length === 0 && !loading ? (
          <p className="text-center text-gray-500">No files uploaded yet.</p>
        ) : (
          <div className="relative">
            {loading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-white bg-opacity-70">
                <div className="w-8 h-8 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
              <AnimatePresence>
                {files.map((file: any) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="relative p-4 transition bg-white border rounded-lg shadow hover:shadow-md"
                  >
                    <p className="font-semibold truncate">
                      {file.key.split("/").pop()}
                    </p>
                    <p className="text-sm text-gray-500">{file.mimeType}</p>
                    <p className="text-sm text-gray-500">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                    <p className="text-xs text-gray-400">
                      Uploaded {formatDistanceToNow(new Date(file.createdAt))}{" "}
                      ago
                    </p>
                    <p className="text-xs text-gray-400">
                      Visibility:{" "}
                      <span className="font-medium">
                        {file.isPrivate ? "Private" : "Public"}
                      </span>
                    </p>
                    <div className="flex justify-between mt-3 text-sm">
                      <button
                        onClick={() => handleDownload(file.id)}
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        Download
                      </button>
                      <button
                        onClick={() => handleToggleVisibility(file.id)}
                        className="text-yellow-600 underline hover:text-yellow-800"
                      >
                        Toggle
                      </button>
                      <button
                        onClick={() => handleDelete(file.id)}
                        className="text-red-600 underline hover:text-red-800"
                      >
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
