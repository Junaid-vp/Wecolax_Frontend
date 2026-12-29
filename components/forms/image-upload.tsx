"use client";

import { useState, useRef, useCallback } from "react";
import { uploadToCloudinary } from "@/lib/cloudinary";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  variant?: "rect" | "circle";
}

export function ImageUpload({
  value,
  onChange,
  label = "Upload image",
  variant = "rect",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      setUploading(true);
      const result = await uploadToCloudinary(file);
      setUploading(false);

      if (result.success && result.url) {
        onChange(result.url);
      } else {
        setError(result.error || "Upload failed");
      }
    },
    [onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  if (variant === "circle") {
    return (
      <div className="flex flex-col items-center">
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`
            relative w-32 h-32 rounded-full cursor-pointer border-2 border-dashed
            flex flex-col items-center justify-center text-center
            transition-colors duration-200
            ${dragOver
              ? "border-foreground bg-muted"
              : "border-border hover:border-foreground/40 hover:bg-muted/50"
            }
            ${value ? "border-solid border-foreground/20 p-0" : "p-3"}
          `}
        >
          {value ? (
            <>
              <img
                src={value}
                alt="Profile photo"
                className="w-full h-full rounded-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange("");
                }}
                className="absolute top-0.5 right-0.5 w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center text-xs shadow-sm cursor-pointer"
                aria-label="Remove photo"
              >
                ×
              </button>
            </>
          ) : uploading ? (
            <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="31.416" strokeDashoffset="10" strokeLinecap="round" />
              </svg>
              Uploading...
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" x2="12" y1="3" y2="15" />
              </svg>
              <span className="text-[11px] font-medium leading-tight">
                {label}
              </span>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleChange}
            className="hidden"
          />
        </div>

        <p className="text-xs text-muted-foreground/80 mt-2.5 text-center">
          Drag & drop or click · JPEG, PNG, WebP · Max 5MB
        </p>
        {error && (
          <p className="text-xs text-destructive mt-1.5 text-center">{error}</p>
        )}
      </div>
    );
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`
          relative cursor-pointer rounded-lg border-2 border-dashed p-6
          flex flex-col items-center justify-center gap-2 text-center
          transition-colors duration-200
          ${dragOver
            ? "border-foreground bg-muted"
            : "border-border hover:border-foreground/30 hover:bg-muted/50"
          }
          ${value ? "border-foreground/20" : ""}
        `}
      >
        {value ? (
          <div className="relative">
            <img
              src={value}
              alt="Uploaded"
              className="w-20 h-20 rounded-lg object-cover"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-destructive text-white flex items-center justify-center text-xs cursor-pointer"
              aria-label="Remove image"
            >
              ×
            </button>
          </div>
        ) : uploading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="31.416" strokeDashoffset="10" strokeLinecap="round" />
            </svg>
            Uploading...
          </div>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" x2="12" y1="3" y2="15" />
            </svg>
            <p className="text-sm text-muted-foreground">
              {label}
            </p>
            <p className="text-xs text-muted-foreground/70">
              Drag & drop or click · JPEG, PNG, WebP · Max 5MB
            </p>
          </>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleChange}
          className="hidden"
        />
      </div>

      {error && (
        <p className="text-xs text-destructive mt-1.5">{error}</p>
      )}
    </div>
  );
}
