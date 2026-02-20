'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import Button from '../ui/Button';

interface PDFViewerProps {
  file: File;
  currentPage: number;
  onPageChange: (page: number) => void;
  onTotalPagesChange: (pages: number) => void;
  children?: React.ReactNode;
}

export default function PDFViewer({
  file,
  currentPage,
  onPageChange,
  onTotalPagesChange,
  children,
}: PDFViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1.5);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pdfDocument, setPdfDocument] = useState<unknown>(null);
  const [pageDimensions, setPageDimensions] = useState({ width: 0, height: 0 });

  // Load PDF document
  useEffect(() => {
    let cancelled = false;

    const loadPDF = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

        const arrayBuffer = await file.arrayBuffer();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;
        if (cancelled) {
          pdf.destroy();
          return;
        }

        setPdfDocument(pdf);
        onTotalPagesChange(pdf.numPages);
      } catch (err) {
        if (!cancelled) {
          setError('Failed to load PDF. Please ensure the file is valid.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadPDF();

    return () => {
      cancelled = true;
    };
  }, [file, onTotalPagesChange]);

  // Render current page
  useEffect(() => {
    if (!pdfDocument || !canvasRef.current) return;

    let cancelled = false;

    const renderPage = async () => {
      setIsLoading(true);

      try {
        const pdf = pdfDocument as { getPage: (page: number) => Promise<unknown> };
        const page = (await pdf.getPage(currentPage)) as {
          getViewport: (opts: { scale: number }) => { width: number; height: number };
          render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: unknown }) => { promise: Promise<void> };
        };

        if (cancelled) return;

        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current!;
        const context = canvas.getContext('2d')!;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        setPageDimensions({ width: viewport.width, height: viewport.height });

        await page.render({ canvasContext: context, viewport }).promise;
      } catch (err) {
        if (!cancelled) {
          setError('Failed to render page');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
    };
  }, [pdfDocument, currentPage, scale]);

  const handlePrevious = useCallback(() => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  }, [currentPage, onPageChange]);

  const handleNext = useCallback(() => {
    const totalPages = (pdfDocument as { numPages?: number })?.numPages || 0;
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  }, [currentPage, onPageChange, pdfDocument]);

  const handleZoomIn = useCallback(() => {
    setScale((prev) => Math.min(prev + 0.25, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setScale((prev) => Math.max(prev - 0.25, 0.5));
  }, []);

  const totalPages = (pdfDocument as { numPages?: number })?.numPages || 0;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevious}
            disabled={currentPage <= 1}
            className="flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </Button>
          <span className="font-bold px-3 py-1 border-3 border-neo-black bg-neo-white">
            Page {currentPage} of {totalPages || '?'}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNext}
            disabled={currentPage >= totalPages}
            className="flex items-center gap-1"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            disabled={scale <= 0.5}
            className="flex items-center gap-1"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="font-bold text-sm min-w-[60px] text-center">
            {Math.round(scale * 100)}%
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            disabled={scale >= 3}
            className="flex items-center gap-1"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* PDF display area */}
      <div
        ref={containerRef}
        className="relative bg-gray-200 border-3 border-neo-black overflow-auto"
        style={{ maxHeight: '70vh' }}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="border-3 border-neo-black bg-neo-white px-6 py-4 shadow-neo">
              <p className="font-bold">Loading PDF...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-red-50">
            <div className="border-3 border-neo-black bg-red-100 px-6 py-4 shadow-neo">
              <p className="font-bold text-red-600">{error}</p>
            </div>
          </div>
        )}

        <div className="relative inline-block min-w-full min-h-full p-8">
          <canvas
            ref={canvasRef}
            className="bg-white shadow-lg mx-auto block"
            style={{ maxWidth: '100%' }}
          />

          {/* Signature overlays container */}
          {pageDimensions.width > 0 && (
            <div
              className="absolute top-8 left-8 pointer-events-none"
              style={{
                width: canvasRef.current?.width || pageDimensions.width * scale,
                height: canvasRef.current?.height || pageDimensions.height * scale,
              }}
            >
              <div className="relative w-full h-full pointer-events-auto">
                {children}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
