"use client";

import React, { useCallback, useRef, useState } from "react";
import { Upload, FileText } from "lucide-react";
import { uploadCV } from "../../lib/api";

type DropzoneProps = {
  onFile: (file: File) => void;
};

export default function Dropzone({ onFile }: DropzoneProps) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const MAX_SIZE = 10 * 1024 * 1024; // 10MB

  const handleFile = useCallback(
    (file: File) => {
      if (file.size > MAX_SIZE) {
        setError("File is larger than 10MB.");
        return;
      }
      setError(null);
      setFileName(file.name);
      onFile(file);
    },
    [onFile]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // reset input so same file can be selected again if needed
    if (inputRef.current) inputRef.current.value = "";
  };

  const openFilePicker = () => inputRef.current?.click();

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setLoading(true);
    try {
      const result = await uploadCV(files[0]);
      // TODO: navigate to results page or set state with `result`
      console.log("analysis result:", result);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openFilePicker}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") openFilePicker();
      }}
      onDragEnter={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragOver(true);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragOver(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragOver(false);
      }}
      onDrop={handleDrop}
      className={`transition-all border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer card ${
        dragOver ? "border-emerald-400 bg-emerald-400/10" : "border-white/10"
      }`}
    >
      <div className="flex flex-col items-center justify-center gap-3 text-white">
        <div className="rounded-full bg-white/10 p-4">
          <Upload size={28} />
        </div>
        <p className="text-lg font-semibold">Drag & Drop your CV</p>
        <p className="text-sm text-white/60">PDF or DOCX (max 10MB)</p>

        <label
          onClick={(e) => {
            // prevent the label click from toggling drag state
            e.stopPropagation();
            openFilePicker();
          }}
          className="btn btn-ghost mt-4 inline-flex items-center gap-2"
        >
          <FileText size={18} />
          <span>Choose file</span>
        </label>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={handleFileSelect}
        />

        {fileName && (
          <p className="mt-3 text-sm text-emerald-400">
            Selected: <span className="font-medium">{fileName}</span>
          </p>
        )}

        {error && (
          <p className="mt-2 text-sm text-red-400" role="alert">
            {error}
          </p>
        )}

        {loading && <div>Uploading...</div>}
      </div>
    </div>
  );
}
