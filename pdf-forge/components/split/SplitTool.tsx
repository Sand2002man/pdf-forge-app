'use client';

import { useState, useCallback } from 'react';
import { SplitMode, SplitOptions as SplitOptionsType, SplitFile, splitPDF } from '@/lib/services/pdf-split';
import { usePDFThumbnails } from '@/lib/hooks/usePDFThumbnails';
import { useFileUpload } from '@/lib/hooks/useFileUpload';
import { validateRange } from '@/lib/utils/range';
import FileDropzone from '../tools/FileDropzone';
import FilePreview from '../tools/FilePreview';
import ProgressBar from '../tools/ProgressBar';
import PageThumbnailGrid from './PageThumbnailGrid';
import PageRangeInput from './PageRangeInput';
import SplitOptions from './SplitOptions';
import SplitResults from './SplitResults';
import Button from '../ui/Button';

type Status = 'idle' | 'processing' | 'success' | 'error';

export default function SplitTool() {
  const { file, error: fileError, handleFileSelect, removeFile } = useFileUpload();
  const { thumbnails, totalPages, isLoading: thumbLoading, error: thumbError } = usePDFThumbnails(file);

  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const [mode, setMode] = useState<SplitMode>('extract-selected');
  const [rangeStr, setRangeStr] = useState('');
  const [everyN, setEveryN] = useState(2);
  const [status, setStatus] = useState<Status>('idle');
  const [resultFiles, setResultFiles] = useState<SplitFile[]>([]);
  const [processingError, setProcessingError] = useState('');

  const handleFileSelectWrapper = useCallback(
    (selectedFile: File) => {
      setSelectedPages([]);
      setStatus('idle');
      setResultFiles([]);
      setProcessingError('');
      handleFileSelect({ length: 1, item: () => selectedFile } as unknown as FileList);
    },
    [handleFileSelect]
  );

  const handleTogglePage = useCallback((pageNumber: number) => {
    setSelectedPages((prev) =>
      prev.includes(pageNumber) ? prev.filter((p) => p !== pageNumber) : [...prev, pageNumber]
    );
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedPages(Array.from({ length: totalPages }, (_, i) => i + 1));
  }, [totalPages]);

  const handleDeselectAll = useCallback(() => {
    setSelectedPages([]);
  }, []);

  const handleModeChange = useCallback((newMode: SplitMode) => {
    setMode(newMode);
  }, []);

  const handleRemoveFile = useCallback(() => {
    removeFile();
    setSelectedPages([]);
    setStatus('idle');
    setResultFiles([]);
    setProcessingError('');
    setRangeStr('');
  }, [removeFile]);

  const getValidationError = (): string => {
    switch (mode) {
      case 'extract-selected':
        if (selectedPages.length === 0) return 'Please select at least one page';
        return '';
      case 'split-range':
        if (!rangeStr.trim()) return 'Please enter a page range';
        if (!validateRange(rangeStr, totalPages)) return 'Invalid page range';
        return '';
      case 'split-every-n':
        if (everyN < 1) return 'N must be at least 1';
        if (everyN >= totalPages) return `N must be less than total pages (${totalPages})`;
        return '';
      case 'extract-all-separate':
        return '';
      default:
        return '';
    }
  };

  const handleSplit = async () => {
    if (!file) return;
    const validationError = getValidationError();
    if (validationError) {
      setProcessingError(validationError);
      return;
    }

    setStatus('processing');
    setProcessingError('');

    try {
      const options: SplitOptionsType = {
        mode,
        selectedPages: mode === 'extract-selected' ? selectedPages.sort((a, b) => a - b) : undefined,
        range: mode === 'split-range' ? rangeStr : undefined,
        everyN: mode === 'split-every-n' ? everyN : undefined,
      };
      const baseName = file.name.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9-_]/g, '-');
      const result = await splitPDF(file, options, baseName);
      setResultFiles(result.files);
      setStatus('success');
    } catch (err) {
      console.error('Split error:', err);
      setProcessingError(err instanceof Error ? err.message : 'Failed to split PDF. Please try again.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    handleRemoveFile();
  };

  if (status === 'success') {
    return (
      <SplitResults
        files={resultFiles}
        originalName={file?.name ?? 'document.pdf'}
        onReset={handleReset}
      />
    );
  }

  if (status === 'processing') {
    return (
      <div className="border-3 border-neo-black bg-neo-white p-8 shadow-neo">
        <ProgressBar isIndeterminate label="Splitting your PDF..." />
        <p className="text-center font-body text-neo-black/70 mt-4">
          This may take a moment for large files
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {!file ? (
        <FileDropzone onFileSelect={handleFileSelectWrapper} />
      ) : (
        <>
          <FilePreview file={file} onRemove={handleRemoveFile} />

          {fileError && (
            <div className="border-3 border-neo-black bg-red-100 p-4">
              <p className="font-body font-bold text-red-600">{fileError}</p>
            </div>
          )}

          {thumbError && (
            <div className="border-3 border-neo-black bg-red-100 p-4">
              <p className="font-body font-bold text-red-600">{thumbError}</p>
            </div>
          )}

          {thumbLoading && (
            <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo">
              <ProgressBar isIndeterminate label="Generating page thumbnails..." />
            </div>
          )}

          {thumbnails.length > 0 && (
            <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo">
              <h2 className="font-heading font-bold text-xl text-neo-black mb-4">
                Select Pages
              </h2>
              <PageThumbnailGrid
                thumbnails={thumbnails}
                selectedPages={selectedPages}
                onTogglePage={handleTogglePage}
                onSelectAll={handleSelectAll}
                onDeselectAll={handleDeselectAll}
              />
            </div>
          )}

          {thumbnails.length > 0 && (
            <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo space-y-4">
              <h2 className="font-heading font-bold text-xl text-neo-black">Configure Split</h2>
              <SplitOptions mode={mode} onModeChange={handleModeChange} />

              {mode === 'split-range' && (
                <PageRangeInput
                  value={rangeStr}
                  onChange={setRangeStr}
                  totalPages={totalPages}
                />
              )}

              {mode === 'split-every-n' && (
                <div className="space-y-2">
                  <label className="block font-bold text-neo-black uppercase text-sm">
                    Pages per chunk
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={totalPages - 1}
                    value={everyN}
                    onChange={(e) => setEveryN(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="w-32 px-4 py-3 border-3 border-neo-black bg-neo-white font-body text-neo-black focus:outline-none transition-all duration-100"
                  />
                  <p className="text-xs text-neo-black/60">
                    Will create {Math.ceil(totalPages / everyN)} file{Math.ceil(totalPages / everyN) !== 1 ? 's' : ''}
                  </p>
                </div>
              )}

              {mode === 'extract-all-separate' && (
                <div className="border-3 border-neo-black bg-neo-cyan/30 p-3">
                  <p className="font-body text-sm text-neo-black">
                    Will extract all {totalPages} pages as separate PDF files.
                  </p>
                </div>
              )}

              {processingError && (
                <div className="border-3 border-neo-black bg-red-100 p-3">
                  <p className="font-body font-bold text-red-600 text-sm">{processingError}</p>
                </div>
              )}

              <Button onClick={handleSplit} size="lg" className="w-full">
                Split PDF
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
