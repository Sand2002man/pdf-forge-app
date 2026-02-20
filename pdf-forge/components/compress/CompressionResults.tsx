"use client";

import { FileText, ArrowDown, CheckCircle } from "lucide-react";
import { formatFileSize, calculateReduction } from "@/lib/utils/format";
import DownloadButton from "../tools/DownloadButton";
import RenameInput from "../tools/RenameInput";
import { useState } from "react";

interface CompressionResultsProps {
  originalFile: File;
  compressedBlob: Blob;
  originalSize: number;
  compressedSize: number;
}

export default function CompressionResults({
  originalFile,
  compressedBlob,
  originalSize,
  compressedSize,
}: CompressionResultsProps) {
  const [filename, setFilename] = useState(generateDefaultFilename(originalFile.name));

  function generateDefaultFilename(originalName: string): string {
    const nameWithoutExt = originalName.replace(/\.[^/.]+$/, '');
    const sanitized = nameWithoutExt
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-')
      .replace(/-+/g, '-');
    return `${sanitized}-pdfforge.pdf`;
  }

  const reduction = calculateReduction(originalSize, compressedSize);
  const isSmaller = compressedSize < originalSize;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 border-3 border-neo-black bg-neo-green shadow-neo mb-4">
          <CheckCircle className="w-8 h-8 text-neo-black" />
        </div>
        <h3 className="font-heading font-bold text-2xl text-neo-black">
          Compression Complete!
        </h3>
      </div>

      <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 border-3 border-neo-black bg-neo-gray">
            <p className="font-body text-sm text-neo-black/70 mb-1">Before</p>
            <p className="font-heading font-bold text-xl text-neo-black">
              {formatFileSize(originalSize)}
            </p>
          </div>
          
          <div className="text-center p-4 border-3 border-neo-black bg-neo-yellow">
            <p className="font-body text-sm text-neo-black/70 mb-1">After</p>
            <p className="font-heading font-bold text-xl text-neo-black">
              {formatFileSize(compressedSize)}
            </p>
          </div>
        </div>

        <div className="mt-4 text-center p-4 border-3 border-neo-black bg-neo-cyan">
          <p className="font-body text-sm text-neo-black/70 mb-1">
            {isSmaller ? 'File size reduced by' : 'Reduction'}
          </p>
          <p className="font-heading font-bold text-3xl text-neo-black">
            {isSmaller ? reduction : '0'}%
          </p>
        </div>
      </div>

      <RenameInput
        originalName={originalFile.name}
        onFilenameChange={setFilename}
      />

      <DownloadButton
        blob={compressedBlob}
        filename={filename}
      />
    </div>
  );
}
