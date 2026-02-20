import { PDFDocument } from 'pdf-lib';
import { parsePageRange } from '@/lib/utils/range';

export type SplitMode =
  | 'extract-selected'
  | 'split-range'
  | 'split-every-n'
  | 'extract-all-separate';

export interface SplitOptions {
  mode: SplitMode;
  selectedPages?: number[];
  range?: string;
  everyN?: number;
}

export interface SplitResult {
  files: SplitFile[];
}

export interface SplitFile {
  blob: Blob;
  pageCount: number;
  filename: string;
}

async function buildPdfFromPages(
  source: PDFDocument,
  pageNumbers: number[]
): Promise<PDFDocument> {
  const newPdf = await PDFDocument.create();
  const indices = pageNumbers.map((n) => n - 1);
  const copiedPages = await newPdf.copyPages(source, indices);
  for (const page of copiedPages) {
    newPdf.addPage(page);
  }
  return newPdf;
}

async function pdfToBlob(doc: PDFDocument): Promise<Blob> {
  const bytes = await doc.save({ useObjectStreams: true });
  return new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' });
}

export async function splitPDF(
  file: File,
  options: SplitOptions,
  baseName: string
): Promise<SplitResult> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  const totalPages = pdfDoc.getPageCount();

  switch (options.mode) {
    case 'extract-selected': {
      const pages = options.selectedPages ?? [];
      if (pages.length === 0) throw new Error('No pages selected');
      const newPdf = await buildPdfFromPages(pdfDoc, pages);
      const blob = await pdfToBlob(newPdf);
      return {
        files: [{ blob, pageCount: newPdf.getPageCount(), filename: `${baseName}-pdfforge.pdf` }],
      };
    }

    case 'split-range': {
      const rangeStr = options.range ?? '';
      const pages = parsePageRange(rangeStr, totalPages);
      if (pages.length === 0) throw new Error('Invalid page range');
      const newPdf = await buildPdfFromPages(pdfDoc, pages);
      const blob = await pdfToBlob(newPdf);
      return {
        files: [{ blob, pageCount: newPdf.getPageCount(), filename: `${baseName}-pdfforge.pdf` }],
      };
    }

    case 'split-every-n': {
      const n = options.everyN ?? 1;
      if (n < 1) throw new Error('N must be at least 1');
      const results: SplitFile[] = [];
      const allPages = Array.from({ length: totalPages }, (_, i) => i + 1);
      for (let i = 0; i < allPages.length; i += n) {
        const chunk = allPages.slice(i, i + n);
        const newPdf = await buildPdfFromPages(pdfDoc, chunk);
        const blob = await pdfToBlob(newPdf);
        const partNum = Math.floor(i / n) + 1;
        results.push({
          blob,
          pageCount: newPdf.getPageCount(),
          filename: `${baseName}-part${partNum}-pdfforge.pdf`,
        });
      }
      return { files: results };
    }

    case 'extract-all-separate': {
      const results: SplitFile[] = [];
      for (let i = 1; i <= totalPages; i++) {
        const newPdf = await buildPdfFromPages(pdfDoc, [i]);
        const blob = await pdfToBlob(newPdf);
        results.push({
          blob,
          pageCount: 1,
          filename: `${baseName}-page${i}-pdfforge.pdf`,
        });
      }
      return { files: results };
    }

    default:
      throw new Error('Unknown split mode');
  }
}
