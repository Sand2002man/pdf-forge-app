import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { ImageResult } from './pdf-to-image';

export async function createZipFromImages(images: ImageResult[], baseName: string): Promise<Blob> {
  const zip = new JSZip();

  for (const image of images) {
    zip.file(`${baseName}-page-${image.pageNumber}-pdfforge.${getExtFromFilename(image.filename)}`, image.blob);
  }

  return await zip.generateAsync({ type: 'blob' });
}

function getExtFromFilename(filename: string): string {
  return filename.split('.').pop() || 'jpg';
}

export function downloadBlob(blob: Blob, filename: string): void {
  saveAs(blob, filename);
}

export function getOutputFilename(
  originalName: string,
  targetFormat: string
): string {
  const nameWithoutExt = originalName.replace(/\.[^/.]+$/, '');
  const sanitized = nameWithoutExt
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-');
  return `${sanitized}-pdfforge.${targetFormat}`;
}
