'use client';

import { Download, CheckCircle, RotateCcw } from 'lucide-react';
import { ImageResult } from '@/lib/services/pdf-to-image';
import Button from '../ui/Button';

interface ConvertResultsProps {
  imageResults: ImageResult[];
  pdfResult: Blob | null;
  targetFormat: string;
  sourceFilename: string;
  onDownloadImages: (format: 'jpg' | 'png') => void;
  onDownloadPDF: () => void;
  onReset: () => void;
}

export default function ConvertResults({
  imageResults,
  pdfResult,
  targetFormat,
  sourceFilename,
  onDownloadImages,
  onDownloadPDF,
  onReset,
}: ConvertResultsProps) {
  const isImageOutput = targetFormat === 'jpg' || targetFormat === 'png';
  const isPDFOutput = targetFormat === 'pdf';

  return (
    <div className="space-y-4">
      <div className="border-3 border-neo-black bg-neo-green/30 p-4 shadow-neo flex items-center gap-3">
        <CheckCircle className="w-6 h-6 text-neo-black flex-shrink-0" />
        <div>
          <p className="font-heading font-bold text-neo-black">Conversion Complete!</p>
          {isImageOutput && imageResults.length > 0 && (
            <p className="font-body text-sm text-neo-black/70">
              {imageResults.length} {imageResults.length === 1 ? 'image' : 'images'} ready to download
              {imageResults.length > 1 && ' (packaged as ZIP)'}
            </p>
          )}
          {isPDFOutput && pdfResult && (
            <p className="font-body text-sm text-neo-black/70">
              PDF ready to download ({formatSize(pdfResult.size)})
            </p>
          )}
        </div>
      </div>

      {isImageOutput && imageResults.length > 0 && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {imageResults.slice(0, 8).map((img) => (
              <div key={img.pageNumber} className="border-3 border-neo-black bg-neo-white overflow-hidden">
                <img
                  src={img.dataUrl}
                  alt={`Page ${img.pageNumber}`}
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="p-1 border-t-3 border-neo-black bg-neo-gray">
                  <p className="font-heading font-bold text-xs text-center text-neo-black">
                    Page {img.pageNumber}
                  </p>
                </div>
              </div>
            ))}
            {imageResults.length > 8 && (
              <div className="border-3 border-neo-black bg-neo-yellow flex items-center justify-center aspect-[3/4]">
                <p className="font-heading font-bold text-neo-black text-center">
                  +{imageResults.length - 8}<br />more
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => onDownloadImages(targetFormat as 'jpg' | 'png')}
            className="w-full border-3 border-neo-black bg-neo-yellow px-6 py-4 shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg active:shadow-neo-active active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 flex items-center justify-center gap-2 font-heading font-bold text-lg"
          >
            <Download className="w-5 h-5" />
            {imageResults.length === 1
              ? `Download ${targetFormat.toUpperCase()}`
              : `Download ZIP (${imageResults.length} ${targetFormat.toUpperCase()} files)`}
          </button>
        </>
      )}

      {isPDFOutput && pdfResult && (
        <button
          onClick={onDownloadPDF}
          className="w-full border-3 border-neo-black bg-neo-yellow px-6 py-4 shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg active:shadow-neo-active active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 flex items-center justify-center gap-2 font-heading font-bold text-lg"
        >
          <Download className="w-5 h-5" />
          Download PDF
        </button>
      )}

      <Button variant="outline" onClick={onReset} className="w-full flex items-center justify-center gap-2">
        <RotateCcw className="w-4 h-4" />
        Convert Another File
      </Button>
    </div>
  );
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
