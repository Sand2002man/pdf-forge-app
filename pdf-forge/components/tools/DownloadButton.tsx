"use client";

import { Download } from "lucide-react";
import { saveAs } from "file-saver";

interface DownloadButtonProps {
  blob: Blob;
  filename: string;
  disabled?: boolean;
}

export default function DownloadButton({ blob, filename, disabled }: DownloadButtonProps) {
  const handleDownload = () => {
    saveAs(blob, filename);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={disabled}
      className="w-full border-3 border-neo-black bg-neo-yellow px-6 py-3 shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg active:shadow-neo-active active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 flex items-center justify-center gap-2 font-heading font-bold text-lg"
    >
      <Download className="w-5 h-5" />
      Download PDF
    </button>
  );
}
