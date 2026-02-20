"use client";

import { useState, useEffect } from "react";
import { generateFilename } from "@/lib/utils/file";

interface RenameInputProps {
  originalName: string;
  onFilenameChange: (filename: string) => void;
}

export default function RenameInput({ originalName, onFilenameChange }: RenameInputProps) {
  const [customName, setCustomName] = useState("");

  useEffect(() => {
    const generated = generateFilename(originalName, customName);
    onFilenameChange(generated);
  }, [customName, originalName, onFilenameChange]);

  return (
    <div className="w-full">
      <label className="block font-bold mb-2 text-neo-black uppercase text-sm">
        Custom filename (optional)
      </label>
      <input
        type="text"
        value={customName}
        onChange={(e) => setCustomName(e.target.value)}
        placeholder="Enter custom name..."
        className="w-full px-4 py-3 border-3 border-neo-black bg-neo-white font-body text-neo-black placeholder:text-gray-500 focus:outline-none focus:shadow-neo-active focus:translate-x-[2px] focus:translate-y-[2px] transition-all duration-100"
      />
      <p className="mt-2 text-xs text-neo-black/60">
        Leave empty to use default: <span className="font-mono">{generateFilename(originalName, "")}</span>
      </p>
    </div>
  );
}
