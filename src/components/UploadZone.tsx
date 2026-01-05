import { Upload, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

interface UploadZoneProps {
  onFileSelect?: (file: File | null) => void;
}

export function UploadZone({ onFileSelect }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be under 10MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onFileSelect?.(file);
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl p-8 transition-all ${
        isDragging
          ? "border-[#0057FF] bg-[#0057FF]/5"
          : "border-border hover:border-[#0057FF]/50"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-64 object-contain rounded-lg"
          />
          <button
            onClick={() => {
              setPreview(null);
              onFileSelect?.(null);
            }}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors"
          >
            ×
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
            <Upload className="h-8 w-8 text-white" />
          </div>
          <div className="text-center">
            <h3 className="mb-2">Drop your product image here</h3>
            <p className="text-sm text-muted-foreground mb-4">
              or click to browse • PNG, JPG up to 10MB
            </p>
          </div>
          <label className="cursor-pointer">
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white rounded-lg hover:opacity-90 transition-opacity">
              <ImageIcon className="h-4 w-4" />
              Choose File
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
