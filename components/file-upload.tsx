"use client";

import React, { useRef, useState, useEffect } from "react";

type UploadState = "default" | "success" | "error" | "disabled";

interface FileUploadProps {
  label?: string;
  accept?: string; // ".png,.jpg,.pdf" or "image/*"
  multiple?: boolean;
  state?: UploadState;
  placeholder?: string;
  showPreview?: boolean;     // show preview actions (default true)
  boxOnly?: boolean;         // show only drop box (no file list)
  fullWidth?: boolean;
  disabledBrowse?: boolean;
  onChange?: (files: File[]) => void;
  initialFiles?: File[];     // for demo/testing (not persisted)
  compact?: boolean;
  imageGrid?: boolean;       // show image preview grid (3 cols)
}

export default function FileUpload({
  label = "Label",
  accept = ".png,.jpg,.jpeg,.pdf",
  multiple = false,
  state = "default",
  placeholder = "Drag and drop here or browse files",
  showPreview = true,
  boxOnly = false,
  fullWidth = false,
  disabledBrowse = false,
  onChange,
  initialFiles = [],
  compact = false,
  imageGrid = false,
}: FileUploadProps) {
  // local helper to combine classes (tiny cn)
  const cn = (...xs: Array<string | false | null | undefined>) =>
    xs.filter(Boolean).join(" ");

  const [files, setFiles] = useState<File[]>(initialFiles || []);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Keep track of created object URLs to revoke later
  const [objectUrls, setObjectUrls] = useState<string[]>([]);

  useEffect(() => {
    return () => {
      // cleanup on unmount
      objectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [objectUrls]);

  const allowed = accept.split(",").map((s) => s.trim().toLowerCase());

  function matchesAllowed(file: File) {
    const ext = "." + (file.name.split(".").pop() || "").toLowerCase();
    // allow `image/*` style accept too
    if (accept.includes("/*") && file.type.split("/")[0] === accept.split("/")[0]) return true;
    return allowed.includes(ext) || allowed.includes(file.type);
  }

  function isImage(file: File) {
    return file.type.startsWith("image/");
  }

  function handleFiles(selected: File[]) {
    if (state === "disabled") return;

    const valid: File[] = [];
    const invalid: File[] = [];

    for (const f of selected) {
      if (matchesAllowed(f)) valid.push(f);
      else invalid.push(f);
    }

    if (invalid.length) {
      console.warn("Invalid file(s) skipped:", invalid.map((f) => f.name));
    }

    const next = multiple ? [...files, ...valid] : [...valid.slice(0, 1)];
    setFiles(next);
    onChange?.(next);

    // create object URLs for image previews and track them for cleanup
    const newUrls = valid.filter(isImage).map((f) => URL.createObjectURL(f));
    setObjectUrls((prev) => [...prev, ...newUrls]);

    console.log("FileUpload - new files:", next.map((f) => f.name));
    if (invalid.length) console.log("FileUpload - invalid:", invalid.map((f) => f.name));
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    if (state === "disabled") return;
    const dropped = Array.from(e.dataTransfer.files || []);
    handleFiles(dropped);
  }

  function onSelectFiles(e: React.ChangeEvent<HTMLInputElement>) {
    if (state === "disabled") return;
    const list = e.target.files ? Array.from(e.target.files) : [];
    handleFiles(list);
    e.currentTarget.value = ""; // clear so same file can be selected again
  }

  function removeAt(index: number) {
    if (state === "disabled") return;
    const removed = files[index];
    setFiles((prev) => {
      const next = prev.filter((_, i) => i !== index);
      onChange?.(next);
      return next;
    });
    console.log("FileUpload - removed file:", removed?.name);
    // If it was an image we created a URL for it earlier; it's okay to let GC revoke later,
    // but we can also revoke proactively by finding matching object URL (best-effort).
  }

  // styling helpers
  const borderColor =
    state === "success"
      ? "border-green-400"
      : state === "error"
      ? "border-red-400"
      : "border-gray-300";

  const bgDisabled = state === "disabled" ? "bg-gray-50 opacity-70" : "bg-white";

  return (
    <div className={cn(fullWidth ? "w-full" : "w-full", compact ? "text-sm" : "")}>
      {/* label + meta */}
      <div className="flex items-baseline justify-between mb-2">
        <div>
          <div className="text-sm font-medium">{label}</div>
          <div className="text-xs text-gray-500">Accepts {accept.replace(/,/g, ", ")}</div>
        </div>

        {!boxOnly && files.length > 0 && (
          <div className="text-xs text-gray-500">
            {files.length} file{files.length > 1 ? "s" : ""}
          </div>
        )}
      </div>

      {/* drop zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        onClick={() => {
          if (!disabledBrowse && state !== "disabled") fileInputRef.current?.click();
        }}
        className={cn(
          "relative rounded-lg border-2 border-dashed p-4 flex flex-col items-center justify-center gap-3 cursor-pointer",
          borderColor,
          bgDisabled,
          boxOnly ? "min-h-[84px]" : "min-h-[120px]"
        )}
      >
        {/* cloud/upload icon */}
        <svg className="w-6 h-6 text-gray-600" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 3v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="3" y="13" width="18" height="8" rx="2" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="text-sm font-medium text-gray-700 text-center">{placeholder}</div>
        <div className="text-xs text-gray-400 text-center">Accepts {accept.replace(/,/g, ", ")}</div>

        <div className="mt-3">
          <button
            type="button"
            disabled={disabledBrowse || state === "disabled"}
            onClick={(e) => {
              e.stopPropagation();
              if (!disabledBrowse && state !== "disabled") fileInputRef.current?.click();
            }}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium",
              disabledBrowse ? "bg-gray-200 text-gray-500" : "bg-black text-white"
            )}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 3v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="3" y="13" width="18" height="8" rx="2" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            Browse
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={onSelectFiles}
          className="hidden"
        />
      </div>

      {/* state messages */}
      {state === "error" && <div className="mt-2 text-xs text-red-600">Upload failed. Invalid file format</div>}
      {state === "success" && <div className="mt-2 text-xs text-green-600">Upload completed.</div>}

      {/* image grid (Figma style) */}
      {imageGrid && files.some(isImage) && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {files.map((f, i) =>
            isImage(f) ? (
              <div key={i} className="relative w-full h-36 rounded-lg overflow-hidden border bg-gray-50">
                <img src={URL.createObjectURL(f)} className="w-full h-full object-cover" alt={f.name} />

                <button
                  onClick={() => removeAt(i)}
                  className="absolute top-1 right-1 bg-white/80 hover:bg-white rounded-full p-1 shadow"
                  aria-label={`Remove ${f.name}`}
                >
                  <svg className="w-4 h-4 text-gray-700" viewBox="0 0 24 24" fill="none">
                    <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ) : null
          )}
        </div>
      )}

      {/* file list (non-image files or mixed fallback) */}
      {!boxOnly && files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((f, i) => {
            // if imageGrid is true and this file is image, skip listing here
            if (imageGrid && isImage(f)) return null;
            return (
              <div key={i} className="flex items-center justify-between border rounded-lg p-3 bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded">
                    <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none">
                      <path d="M12 3v10" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="3" y="13" width="18" height="8" rx="2" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </div>

                  <div>
                    <div className="text-sm font-medium">{f.name}</div>
                    <div className="text-xs text-gray-500">{(f.size / 1024).toFixed(1)} KB</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {showPreview && (
                    <button
                      onClick={() => {
                        if (isImage(f)) {
                          const url = URL.createObjectURL(f);
                          window.open(url);
                          // revoke after some time
                          setTimeout(() => URL.revokeObjectURL(url), 1000 * 15);
                        } else {
                          alert(`Preview: ${f.name}`);
                        }
                      }}
                      className="text-xs text-blue-600 underline"
                    >
                      Preview
                    </button>
                  )}

                  <button
                    onClick={() => removeAt(i)}
                    className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100"
                    aria-label={`Remove ${f.name}`}
                  >
                    <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none">
                      <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M6 6l12 12" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
