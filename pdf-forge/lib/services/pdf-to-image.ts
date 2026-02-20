export interface ImageResult {
  pageNumber: number;
  dataUrl: string;
  filename: string;
  blob: Blob;
}

export interface PDFToImageOptions {
  format: 'jpg' | 'png';
  quality: number;
  dpi: number;
  pages?: number[];
  onProgress?: (current: number, total: number) => void;
}

export async function convertPDFToImages(
  pdfFile: File,
  options: PDFToImageOptions
): Promise<ImageResult[]> {
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

  const arrayBuffer = await pdfFile.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const pagesToConvert =
    options.pages && options.pages.length > 0
      ? options.pages
      : Array.from({ length: pdf.numPages }, (_, i) => i + 1);

  const results: ImageResult[] = [];
  const total = pagesToConvert.length;

  const CONCURRENCY = 3;
  let index = 0;

  async function processNext(): Promise<void> {
    const current = index++;
    if (current >= pagesToConvert.length) return;

    const pageNum = pagesToConvert[current];
    const page = await pdf.getPage(pageNum);
    const scale = options.dpi / 72;
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    await page.render({ canvas, viewport }).promise;

    const mimeType = options.format === 'jpg' ? 'image/jpeg' : 'image/png';
    const quality = options.format === 'jpg' ? options.quality / 100 : undefined;

    const dataUrl = canvas.toDataURL(mimeType, quality);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error('Failed to convert canvas to blob'));
        },
        mimeType,
        quality
      );
    });

    results.push({
      pageNumber: pageNum,
      dataUrl,
      filename: `page-${pageNum}.${options.format}`,
      blob,
    });

    if (options.onProgress) {
      options.onProgress(results.length, total);
    }
  }

  const workers: Promise<void>[] = [];
  for (let i = 0; i < Math.min(CONCURRENCY, pagesToConvert.length); i++) {
    workers.push(
      (async () => {
        while (index < pagesToConvert.length) {
          await processNext();
        }
      })()
    );
  }

  await Promise.all(workers);

  results.sort((a, b) => a.pageNumber - b.pageNumber);

  return results;
}
