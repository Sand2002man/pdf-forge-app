"use client";

import { FileText, X } from "lucide-react";
import { formatFileSize } from "@/lib/utils/format";

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
}

export default function FilePreview({ file, onRemove }: FilePreviewProps) {
  return (
    <div className="border-3 border-neo-black bg-neo-white p-4 shadow-neo flex items-center gap-4">
      <div className="w-12 h-12 border-3 border-neo-black bg-neo-yellow flex items-center justify-center flex-shrink-0">
        <FileText className="w-6 h-6 text-neo-black" />
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="font-heading font-bold text-neo-black truncate">
          {file.name}
        </p>
        <p className="font-body text-sm text-neo-black/70">
          {formatFileSize(file.size)}
        </p>
      </div>
      
      <button
        type="button"
        onClick={onRemove}
        className="w-10 h-10 border-3 border-neo-black bg-neo-pink flex items-center justify-center hover:bg-neo-pink/80 transition-colors flex-shrink-0"
        aria-label="Remove file"
      >
        <X className="w-5 h-5 text-neo-black" />
      </button>
    </div>
  );
}
