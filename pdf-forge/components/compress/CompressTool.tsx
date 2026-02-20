"use client";

import { useState, useCallback } from "react";
import { CompressionLevel, compressPDF } from "@/lib/services/pdf-compress";
import { useFileUpload } from "@/lib/hooks/useFileUpload";
import FileDropzone from "../tools/FileDropzone";
import FilePreview from "../tools/FilePreview";
import ProgressBar from "../tools/ProgressBar";
import CompressionOptions from "./CompressionOptions";
import SizeSelector from "./SizeSelector";
import CompressionResults from "./CompressionResults";
import Button from "../ui/Button";

export type CompressionStatus = 'idle' | 'processing' | 'success' | 'error';

export default function CompressTool() {
  const { file, error: fileError, handleFileSelect, removeFile } = useFileUpload();
  
  const [compressionLevel, setCompressionLevel] = useState<CompressionLevel>('medium');
  const [customSize, setCustomSize] = useState<number>(1);
  const [customUnit, setCustomUnit] = useState<'KB' | 'MB'>('MB');
  const [customError, setCustomError] = useState<string>('');
  
  const [status, setStatus] = useState<CompressionStatus>('idle');
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [processingError, setProcessingError] = useState<string>('');

  const handleFileSelectWrapper = useCallback((selectedFile: File) => {
    handleFileSelect({ length: 1, item: (index: number) => ({ ...selectedFile, name: selectedFile.name }) } as unknown as FileList);
  }, [handleFileSelect]);

  const handleCompress = async () => {
    if (!file) return;

    // Validate custom size if needed
    if (compressionLevel === 'custom') {
      const targetBytes = customUnit === 'KB' ? customSize * 1024 : customSize * 1024 * 1024;
      if (targetBytes >= file.size) {
        setCustomError('Target size must be smaller than original file');
        return;
      }
      setCustomError('');
    }

    setStatus('processing');
    setProcessingError('');

    try {
      const result = await compressPDF(file, {
        level: compressionLevel,
        targetSize: compressionLevel === 'custom' 
          ? (customUnit === 'KB' ? customSize * 1024 : customSize * 1024 * 1024)
          : undefined,
      });

      setCompressedBlob(result.blob);
      setCompressedSize(result.compressedSize);
      setStatus('success');
    } catch (err) {
      console.error('Compression error:', err);
      setProcessingError('Failed to compress PDF. Please try again.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setCompressedBlob(null);
    setCompressedSize(0);
    setProcessingError('');
    removeFile();
  };

  const isLargeFile = file && file.size > 10 * 1024 * 1024; // 10MB

  return (
    <div className="w-full max-w-2xl mx-auto">
      {status === 'idle' && (
        <>
          {!file ? (
            <FileDropzone onFileSelect={handleFileSelectWrapper} />
          ) : (
            <div className="space-y-6">
              <FilePreview file={file} onRemove={removeFile} />
              
              {isLargeFile && (
                <div className="border-3 border-neo-black bg-neo-yellow p-4 shadow-neo">
                  <p className="font-body font-bold text-neo-black">
                    ⚠️ Large file detected ({((file.size) / (1024 * 1024)).toFixed(2)} MB)
                  </p>
                  <p className="font-body text-sm text-neo-black/70 mt-1">
                    For files over 10MB, client-side compression may be slow or may not achieve significant reduction.
                    Consider using a smaller file for better results.
                  </p>
                </div>
              )}

              <CompressionOptions
                selectedLevel={compressionLevel}
                onLevelChange={setCompressionLevel}
              />

              {compressionLevel === 'custom' && file && (
                <div className="border-3 border-neo-black bg-neo-white p-4 shadow-neo">
                  <SizeSelector
                    value={customSize}
                    unit={customUnit}
                    onValueChange={setCustomSize}
                    onUnitChange={setCustomUnit}
                    originalSize={file.size}
                    error={customError}
                  />
                </div>
              )}

              {fileError && (
                <div className="border-3 border-neo-black bg-red-100 p-4">
                  <p className="font-body font-bold text-red-600">{fileError}</p>
                </div>
              )}

              <Button
                onClick={handleCompress}
                size="lg"
                className="w-full"
              >
                Compress PDF
              </Button>
            </div>
          )}
        </>
      )}

      {status === 'processing' && (
        <div className="border-3 border-neo-black bg-neo-white p-8 shadow-neo">
          <ProgressBar isIndeterminate label="Compressing your PDF..." />
          <p className="text-center font-body text-neo-black/70 mt-4">
            This may take a moment depending on file size
          </p>
        </div>
      )}

      {status === 'success' && file && compressedBlob && (
        <CompressionResults
          originalFile={file}
          compressedBlob={compressedBlob}
          originalSize={file.size}
          compressedSize={compressedSize}
        />
      )}

      {status === 'error' && (
        <div className="space-y-6">
          <div className="border-3 border-neo-black bg-red-100 p-4">
            <p className="font-body font-bold text-red-600">{processingError}</p>
          </div>
          <Button onClick={handleReset} size="lg" className="w-full">
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
}
