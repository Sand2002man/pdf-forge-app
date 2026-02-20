'use client';

import { useState } from 'react';
import { usePDFThumbnails } from '@/lib/hooks/usePDFThumbnails';
import { PDFToImageOptions, PDFToImageSettings } from './ConversionOptions';
import { parsePageRange } from '@/lib/utils/range';
import { PDFToImageConfig } from '@/lib/hooks/useFileConversion';
import ProgressBar from '../tools/ProgressBar';
import Button from '../ui/Button';

interface PDFToImageConverterProps {
  file: File;
  targetFormat: 'jpg' | 'png';
  converting: boolean;
  progress: number;
  onConvert: (config: PDFToImageConfig) => void;
}

export default function PDFToImageConverter({
  file,
  targetFormat,
  converting,
  progress,
  onConvert,
}: PDFToImageConverterProps) {
  const { thumbnails, totalPages, isLoading, error } = usePDFThumbnails(file);

  const [settings, setSettings] = useState<PDFToImageSettings>({
    format: targetFormat,
    quality: 80,
    dpi: 150,
    pageMode: 'all',
    pageRange: '',
  });

  const [rangeError, setRangeError] = useState('');

  const handleConvert = () => {
    setRangeError('');

    let pages: number[] = [];
    if (settings.pageMode === 'range' && totalPages > 1) {
      if (!settings.pageRange.trim()) {
        setRangeError('Please enter a page range');
        return;
      }
      pages = parsePageRange(settings.pageRange, totalPages);
      if (pages.length === 0) {
        setRangeError('Invalid page range');
        return;
      }
    }

    onConvert({
      format: settings.format,
      quality: settings.quality,
      dpi: settings.dpi,
      pages,
    });
  };

  if (converting) {
    return (
      <div className="border-3 border-neo-black bg-neo-white p-8 shadow-neo">
        <ProgressBar
          progress={progress}
          label={`Converting pages... ${progress}%`}
        />
        <p className="text-center font-body text-neo-black/70 mt-4">
          Please wait while your PDF pages are being converted
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {isLoading && (
        <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo">
          <ProgressBar isIndeterminate label="Loading PDF..." />
        </div>
      )}

      {error && (
        <div className="border-3 border-neo-black bg-red-100 p-4">
          <p className="font-body font-bold text-red-600">{error}</p>
        </div>
      )}

      {!isLoading && thumbnails.length > 0 && (
        <div className="border-3 border-neo-black bg-neo-white p-4 shadow-neo">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-16 h-20 border-3 border-neo-black bg-neo-gray overflow-hidden flex-shrink-0">
              {thumbnails[0]?.thumbnailUrl ? (
                <img
                  src={thumbnails[0].thumbnailUrl}
                  alt="First page preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-neo-gray" />
              )}
            </div>
            <div>
              <p className="font-heading font-bold text-neo-black">{file.name}</p>
              <p className="font-body text-sm text-neo-black/70">
                {totalPages} {totalPages === 1 ? 'page' : 'pages'}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo space-y-5">
        <h3 className="font-heading font-bold text-lg text-neo-black">Conversion Settings</h3>

        <PDFToImageOptions
          settings={settings}
          totalPages={totalPages}
          onChange={setSettings}
        />

        {rangeError && (
          <div className="border-3 border-neo-black bg-red-100 p-3">
            <p className="font-body font-bold text-red-600 text-sm">{rangeError}</p>
          </div>
        )}

        <Button onClick={handleConvert} size="lg" className="w-full" disabled={isLoading}>
          Convert to {settings.format.toUpperCase()}
        </Button>
      </div>
    </div>
  );
}
