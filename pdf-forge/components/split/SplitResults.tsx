'use client';

import { useState } from 'react';
import { CheckCircle, Download, FileText, Archive } from 'lucide-react';
import { SplitFile } from '@/lib/services/pdf-split';
import { saveAs } from 'file-saver';
import Button from '../ui/Button';

interface SplitResultsProps {
  files: SplitFile[];
  originalName: string;
  onReset: () => void;
}

export default function SplitResults({ files, originalName, onReset }: SplitResultsProps) {
  const [downloading, setDownloading] = useState(false);
  const [customNames, setCustomNames] = useState<Record<number, string>>({});

  const getFilename = (index: number, defaultName: string) => {
    return customNames[index]?.trim() || defaultName;
  };

  const handleDownloadSingle = (file: SplitFile, index: number) => {
    saveAs(file.blob, getFilename(index, file.filename));
  };

  const handleDownloadZip = async () => {
    setDownloading(true);
    try {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      files.forEach((file, index) => {
        zip.file(getFilename(index, file.filename), file.blob);
      });
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const baseName = originalName.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9-_]/g, '-');
      saveAs(zipBlob, `${baseName}-pdfforge.zip`);
    } catch {
      files.forEach((file, index) => {
        saveAs(file.blob, getFilename(index, file.filename));
      });
    } finally {
      setDownloading(false);
    }
  };

  const isMultiple = files.length > 1;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 border-3 border-neo-black bg-neo-green shadow-neo mb-4">
          <CheckCircle className="w-8 h-8 text-neo-black" />
        </div>
        <h3 className="font-heading font-bold text-2xl text-neo-black">Split Complete!</h3>
        <p className="font-body text-neo-black/70 mt-1">
          Created {files.length} file{files.length !== 1 ? 's' : ''} from{' '}
          {files.reduce((sum, f) => sum + f.pageCount, 0)} page
          {files.reduce((sum, f) => sum + f.pageCount, 0) !== 1 ? 's' : ''}
        </p>
      </div>

      {isMultiple && (
        <div className="border-3 border-neo-black bg-neo-yellow p-4 shadow-neo">
          <button
            onClick={handleDownloadZip}
            disabled={downloading}
            className="w-full flex items-center justify-center gap-2 font-heading font-bold text-lg text-neo-black disabled:opacity-50"
          >
            <Archive className="w-5 h-5" />
            {downloading ? 'Preparing ZIP...' : `Download All as ZIP (${files.length} files)`}
          </button>
        </div>
      )}

      <div className="space-y-3">
        {files.map((file, index) => (
          <div
            key={index}
            className="border-3 border-neo-black bg-neo-white p-4 shadow-neo space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-3 border-neo-black bg-neo-cyan flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-neo-black" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-heading font-bold text-neo-black text-sm truncate">
                  {getFilename(index, file.filename)}
                </p>
                <p className="font-body text-xs text-neo-black/60">
                  {file.pageCount} page{file.pageCount !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <input
              type="text"
              value={customNames[index] ?? ''}
              onChange={(e) =>
                setCustomNames((prev) => ({ ...prev, [index]: e.target.value }))
              }
              placeholder={file.filename}
              className="w-full px-3 py-2 border-3 border-neo-black bg-neo-white font-body text-sm text-neo-black placeholder:text-gray-400 focus:outline-none transition-all duration-100"
            />

            <button
              onClick={() => handleDownloadSingle(file, index)}
              className="w-full border-3 border-neo-black bg-neo-yellow px-4 py-2 shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg active:shadow-neo-active active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 flex items-center justify-center gap-2 font-heading font-bold text-sm"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        ))}
      </div>

      <Button variant="outline" size="lg" className="w-full" onClick={onReset}>
        Split Another PDF
      </Button>
    </div>
  );
}
