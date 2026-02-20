'use client';

import { useState, useCallback } from 'react';
import { FileType, detectFileType } from '@/lib/utils/file-type';
import { ImageResult, PDFToImageOptions, convertPDFToImages } from '@/lib/services/pdf-to-image';
import { ImageToPDFOptions, convertImagesToPDF } from '@/lib/services/image-to-pdf';
import { createZipFromImages, getOutputFilename } from '@/lib/services/pdf-convert';

export type ConversionStep = 'upload' | 'select' | 'configure' | 'result';
export type ConversionStatus = 'idle' | 'converting' | 'success' | 'error';

export interface ConversionState {
  files: File[];
  sourceFormat: FileType | null;
  targetFormat: string | null;
  step: ConversionStep;
  status: ConversionStatus;
  progress: number;
  progressTotal: number;
  error: string | null;
  imageResults: ImageResult[];
  pdfResult: Blob | null;
}

export interface PDFToImageConfig {
  format: 'jpg' | 'png';
  quality: number;
  dpi: number;
  pages: number[];
}

export interface ImageToPDFConfig {
  pageSize: 'a4' | 'letter' | 'original';
  fit: 'contain' | 'fill' | 'stretch';
}

export function useFileConversion() {
  const [state, setState] = useState<ConversionState>({
    files: [],
    sourceFormat: null,
    targetFormat: null,
    step: 'upload',
    status: 'idle',
    progress: 0,
    progressTotal: 0,
    error: null,
    imageResults: [],
    pdfResult: null,
  });

  const setFiles = useCallback((files: File[]) => {
    if (files.length === 0) return;

    let sourceFormat: FileType | null = null;
    try {
      sourceFormat = detectFileType(files[0]);
    } catch {
      setState((prev) => ({
        ...prev,
        error: 'Unsupported file type. Please upload a PDF, JPG, PNG, or DOCX file.',
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      files,
      sourceFormat,
      targetFormat: null,
      step: 'select',
      error: null,
      imageResults: [],
      pdfResult: null,
    }));
  }, []);

  const selectTarget = useCallback((target: string) => {
    setState((prev) => ({
      ...prev,
      targetFormat: target,
      step: 'configure',
    }));
  }, []);

  const reorderFiles = useCallback((newOrder: File[]) => {
    setState((prev) => ({ ...prev, files: newOrder }));
  }, []);

  const removeFile = useCallback((index: number) => {
    setState((prev) => {
      const newFiles = prev.files.filter((_, i) => i !== index);
      if (newFiles.length === 0) {
        return {
          ...prev,
          files: [],
          sourceFormat: null,
          targetFormat: null,
          step: 'upload' as ConversionStep,
        };
      }
      return { ...prev, files: newFiles };
    });
  }, []);

  const convertPDFToImage = useCallback(
    async (config: PDFToImageConfig) => {
      const { files, sourceFormat } = state;
      if (!files[0] || sourceFormat !== 'pdf') return;

      setState((prev) => ({ ...prev, status: 'converting', progress: 0, error: null }));

      try {
        const opts: PDFToImageOptions = {
          format: config.format,
          quality: config.quality,
          dpi: config.dpi,
          pages: config.pages.length > 0 ? config.pages : undefined,
          onProgress: (current, total) => {
            setState((prev) => ({
              ...prev,
              progress: Math.round((current / total) * 100),
              progressTotal: total,
            }));
          },
        };

        const results = await convertPDFToImages(files[0], opts);

        setState((prev) => ({
          ...prev,
          status: 'success',
          step: 'result',
          imageResults: results,
          progress: 100,
        }));
      } catch (err) {
        setState((prev) => ({
          ...prev,
          status: 'error',
          error: err instanceof Error ? err.message : 'Conversion failed. Please try again.',
        }));
      }
    },
    [state]
  );

  const convertImagesToNewPDF = useCallback(
    async (config: ImageToPDFConfig) => {
      const { files } = state;
      if (files.length === 0) return;

      setState((prev) => ({ ...prev, status: 'converting', progress: 0, error: null }));

      try {
        const opts: ImageToPDFOptions = {
          pageSize: config.pageSize,
          fit: config.fit,
          onProgress: (current, total) => {
            setState((prev) => ({
              ...prev,
              progress: Math.round((current / total) * 100),
              progressTotal: total,
            }));
          },
        };

        const blob = await convertImagesToPDF(files, opts);

        setState((prev) => ({
          ...prev,
          status: 'success',
          step: 'result',
          pdfResult: blob,
          progress: 100,
        }));
      } catch (err) {
        setState((prev) => ({
          ...prev,
          status: 'error',
          error: err instanceof Error ? err.message : 'Conversion failed. Please try again.',
        }));
      }
    },
    [state]
  );

  const downloadImages = useCallback(
    async (format: 'jpg' | 'png') => {
      const { imageResults, files } = state;
      if (imageResults.length === 0) return;

      const baseName = files[0]?.name.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9-_]/g, '-') || 'document';

      if (imageResults.length === 1) {
        const { saveAs } = await import('file-saver');
        saveAs(imageResults[0].blob, `${baseName}-page-1-pdfforge.${format}`);
      } else {
        const zip = await createZipFromImages(imageResults, baseName);
        const { saveAs } = await import('file-saver');
        saveAs(zip, `${baseName}-pdfforge.zip`);
      }
    },
    [state]
  );

  const downloadPDF = useCallback(async () => {
    const { pdfResult, files } = state;
    if (!pdfResult) return;

    const baseName = files[0]?.name || 'images';
    const filename = getOutputFilename(baseName, 'pdf');
    const { saveAs } = await import('file-saver');
    saveAs(pdfResult, filename);
  }, [state]);

  const reset = useCallback(() => {
    setState({
      files: [],
      sourceFormat: null,
      targetFormat: null,
      step: 'upload',
      status: 'idle',
      progress: 0,
      progressTotal: 0,
      error: null,
      imageResults: [],
      pdfResult: null,
    });
  }, []);

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.step === 'select') return { ...prev, step: 'upload', files: [], sourceFormat: null };
      if (prev.step === 'configure') return { ...prev, step: 'select', targetFormat: null };
      if (prev.step === 'result') return { ...prev, step: 'configure', status: 'idle', imageResults: [], pdfResult: null };
      return prev;
    });
  }, []);

  return {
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
  };
}
