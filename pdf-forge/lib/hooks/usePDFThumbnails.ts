'use client';

import { useState, useEffect, useRef } from 'react';

export interface PageThumbnailData {
  pageNumber: number;
  thumbnailUrl: string | null;
  loading: boolean;
}

export function usePDFThumbnails(file: File | null) {
  const [thumbnails, setThumbnails] = useState<PageThumbnailData[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    if (!file) {
      setThumbnails([]);
      setTotalPages(0);
      setError(null);
      return;
    }

    let cancelled = false;

    const generate = async () => {
      setIsLoading(true);
      setError(null);
      setThumbnails([]);

      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current = [];

      try {
        const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

        const arrayBuffer = await file.arrayBuffer();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdfDocument = await loadingTask.promise;
        if (cancelled) {
          pdfDocument.destroy();
          return;
        }

        const numPages = pdfDocument.numPages;
        setTotalPages(numPages);

        const initialThumbs: PageThumbnailData[] = Array.from(
          { length: numPages },
          (_, i) => ({ pageNumber: i + 1, thumbnailUrl: null, loading: true })
        );
        setThumbnails(initialThumbs);
        setIsLoading(false);

        for (let i = 1; i <= numPages; i++) {
          if (cancelled) break;

          try {
            const page = await pdfDocument.getPage(i);
            if (cancelled) break;

            const scale = 0.3;
            const viewport = page.getViewport({ scale });

            const canvas = document.createElement('canvas');
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);

            await page.render({ canvas, viewport }).promise;
            if (cancelled) break;

            canvas.toBlob((blob) => {
              if (!blob || cancelled) return;
              const url = URL.createObjectURL(blob);
              objectUrlsRef.current.push(url);
              setThumbnails((prev) =>
                prev.map((t) =>
                  t.pageNumber === i ? { ...t, thumbnailUrl: url, loading: false } : t
                )
              );
            }, 'image/jpeg', 0.7);
          } catch {
            setThumbnails((prev) =>
              prev.map((t) =>
                t.pageNumber === i ? { ...t, loading: false } : t
              )
            );
          }
        }
      } catch {
        if (!cancelled) {
          setError('Failed to load PDF. Please ensure the file is a valid PDF.');
          setIsLoading(false);
        }
      }
    };

    generate();

    return () => {
      cancelled = true;
    };
  }, [file]);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  return { thumbnails, totalPages, isLoading, error };
}
