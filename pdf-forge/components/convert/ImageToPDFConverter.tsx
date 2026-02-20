'use client';

import { useState } from 'react';
import { ImageToPDFOptionsPanel, ImageToPDFSettings } from './ConversionOptions';
import BatchFileList from './BatchFileList';
import { ImageToPDFConfig } from '@/lib/hooks/useFileConversion';
import ProgressBar from '../tools/ProgressBar';
import Button from '../ui/Button';

interface ImageToPDFConverterProps {
  files: File[];
  converting: boolean;
  progress: number;
  onConvert: (config: ImageToPDFConfig) => void;
  onRemoveFile: (index: number) => void;
  onReorderFiles: (newOrder: File[]) => void;
}

export default function ImageToPDFConverter({
  files,
  converting,
  progress,
  onConvert,
  onRemoveFile,
  onReorderFiles,
}: ImageToPDFConverterProps) {
  const [settings, setSettings] = useState<ImageToPDFSettings>({
    pageSize: 'a4',
    fit: 'contain',
  });

  const handleConvert = () => {
    onConvert({
      pageSize: settings.pageSize,
      fit: settings.fit,
    });
  };

  if (converting) {
    return (
      <div className="border-3 border-neo-black bg-neo-white p-8 shadow-neo">
        <ProgressBar progress={progress} label={`Creating PDF... ${progress}%`} />
        <p className="text-center font-body text-neo-black/70 mt-4">
          Combining {files.length} {files.length === 1 ? 'image' : 'images'} into PDF
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo">
        <h3 className="font-heading font-bold text-lg text-neo-black mb-4">
          Images to Combine
        </h3>
        <BatchFileList files={files} onRemove={onRemoveFile} onReorder={onReorderFiles} />
      </div>

      <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo space-y-5">
        <h3 className="font-heading font-bold text-lg text-neo-black">PDF Settings</h3>

        <ImageToPDFOptionsPanel settings={settings} onChange={setSettings} />

        <Button
          onClick={handleConvert}
          size="lg"
          className="w-full"
          disabled={files.length === 0}
        >
          Create PDF ({files.length} {files.length === 1 ? 'image' : 'images'})
        </Button>
      </div>
    </div>
  );
}
