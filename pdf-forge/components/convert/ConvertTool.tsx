'use client';

import { useRef, useState, useCallback } from 'react';
import { Upload, FileText, ArrowLeft } from 'lucide-react';
import { useFileConversion } from '@/lib/hooks/useFileConversion';
import { getValidConversions } from '@/lib/utils/file-type';
import { cn } from '@/lib/utils/cn';
import FormatSelector from './FormatSelector';
import PDFToImageConverter from './PDFToImageConverter';
import ImageToPDFConverter from './ImageToPDFConverter';
import DOCXConverter from './DOCXConverter';
import ConvertResults from './ConvertResults';

const ACCEPTED_TYPES = 'application/pdf,image/jpeg,image/png,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

const STEP_LABELS = ['Upload', 'Select', 'Configure', 'Download'];
const STEP_KEYS = ['upload', 'select', 'configure', 'result'] as const;

export default function ConvertTool() {
  const {
    state,
    setFiles,
    selectTarget,
    reorderFiles,
    removeFile,
    convertPDFToImage,
    convertImagesToNewPDF,
    downloadImages,
    downloadPDF,
    reset,
    goBack,
  } = useFileConversion();

  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;
      const files = Array.from(fileList);
      setFiles(files);
    },
    [setFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const stepIndex = STEP_KEYS.indexOf(state.step);
  const isConverting = state.status === 'converting';

  const conversions =
    state.sourceFormat ? getValidConversions(state.sourceFormat) : [];

  const isDocxConversion =
    (state.targetFormat === 'docx') ||
    (state.sourceFormat === 'docx' && state.targetFormat === 'pdf');

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Step Indicator */}
      <div className="flex items-center gap-0">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div
              className={cn(
                'w-8 h-8 border-3 border-neo-black flex items-center justify-center font-heading font-black text-sm flex-shrink-0',
                i < stepIndex
                  ? 'bg-neo-green text-neo-black'
                  : i === stepIndex
                  ? 'bg-neo-yellow text-neo-black'
                  : 'bg-neo-white text-neo-black/40'
              )}
            >
              {i < stepIndex ? '✓' : i + 1}
            </div>
            <span
              className={cn(
                'ml-1.5 font-heading font-bold text-xs uppercase tracking-wide hidden sm:block',
                i === stepIndex ? 'text-neo-black' : 'text-neo-black/40'
              )}
            >
              {label}
            </span>
            {i < STEP_LABELS.length - 1 && (
              <div
                className={cn(
                  'flex-1 h-0.5 mx-2',
                  i < stepIndex ? 'bg-neo-black' : 'bg-neo-black/20'
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Upload */}
      {state.step === 'upload' && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'border-3 border-dashed border-neo-black p-10 md:p-16 text-center cursor-pointer transition-all duration-200',
            isDragging
              ? 'bg-neo-yellow shadow-neo-lg translate-x-[-4px] translate-y-[-4px]'
              : 'bg-neo-white hover:bg-neo-cyan/30'
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_TYPES}
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
          <div className="flex flex-col items-center gap-4">
            <div
              className={cn(
                'w-16 h-16 md:w-20 md:h-20 border-3 border-neo-black bg-neo-white flex items-center justify-center shadow-neo',
                isDragging && 'bg-neo-yellow'
              )}
            >
              {isDragging ? (
                <FileText className="w-8 h-8 md:w-10 md:h-10 text-neo-black" />
              ) : (
                <Upload className="w-8 h-8 md:w-10 md:h-10 text-neo-black" />
              )}
            </div>
            <div className="space-y-2">
              <p className="font-heading font-bold text-lg md:text-xl text-neo-black">
                {isDragging ? 'Drop your files here' : 'Drag & drop files here'}
              </p>
              <p className="font-body text-sm md:text-base text-neo-black/70">
                or click to browse files
              </p>
              <p className="font-body text-xs text-neo-black/50 mt-2">
                Supports: PDF, JPG, PNG, DOCX
              </p>
              <p className="font-body text-xs text-neo-black/40">
                Upload multiple images to combine into one PDF
              </p>
            </div>
          </div>
        </div>
      )}

      {state.error && (
        <div className="border-3 border-neo-black bg-red-100 p-4">
          <p className="font-body font-bold text-red-600">{state.error}</p>
        </div>
      )}

      {/* Step 2: Select Conversion */}
      {state.step === 'select' && state.sourceFormat && (
        <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-xl text-neo-black">Select Conversion</h2>
            <button
              onClick={goBack}
              className="flex items-center gap-1 font-body text-sm text-neo-black/60 hover:text-neo-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Change file
            </button>
          </div>

          <FormatSelector
            sourceFormat={state.sourceFormat}
            conversions={conversions}
            selected={state.targetFormat}
            onSelect={selectTarget}
          />
        </div>
      )}

      {/* Step 3: Configure */}
      {state.step === 'configure' && state.sourceFormat && state.targetFormat && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-xl text-neo-black">
              Configure Conversion
            </h2>
            <button
              onClick={goBack}
              className="flex items-center gap-1 font-body text-sm text-neo-black/60 hover:text-neo-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>

          {state.sourceFormat === 'pdf' &&
            (state.targetFormat === 'jpg' || state.targetFormat === 'png') && (
              <PDFToImageConverter
                file={state.files[0]}
                targetFormat={state.targetFormat as 'jpg' | 'png'}
                converting={isConverting}
                progress={state.progress}
                onConvert={convertPDFToImage}
              />
            )}

          {(state.sourceFormat === 'jpg' || state.sourceFormat === 'png') &&
            state.targetFormat === 'pdf' && (
              <ImageToPDFConverter
                files={state.files}
                converting={isConverting}
                progress={state.progress}
                onConvert={convertImagesToNewPDF}
                onRemoveFile={removeFile}
                onReorderFiles={reorderFiles}
              />
            )}

          {isDocxConversion && (
            <DOCXConverter
              sourceFormat={state.sourceFormat as 'pdf' | 'docx'}
              targetFormat={state.targetFormat}
            />
          )}
        </>
      )}

      {/* Step 4: Results */}
      {state.step === 'result' && state.targetFormat && (
        <ConvertResults
          imageResults={state.imageResults}
          pdfResult={state.pdfResult}
          targetFormat={state.targetFormat}
          sourceFilename={state.files[0]?.name || 'file'}
          onDownloadImages={downloadImages}
          onDownloadPDF={downloadPDF}
          onReset={reset}
        />
      )}
    </div>
  );
}
