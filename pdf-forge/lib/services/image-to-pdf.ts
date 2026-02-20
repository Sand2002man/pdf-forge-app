import { PDFDocument, PageSizes } from 'pdf-lib';

export type PageSizeOption = 'a4' | 'letter' | 'original';
export type FitOption = 'contain' | 'fill' | 'stretch';

export interface ImageToPDFOptions {
  pageSize: PageSizeOption;
  fit: FitOption;
  onProgress?: (current: number, total: number) => void;
}

interface Dimensions {
  x: number;
  y: number;
  width: number;
  height: number;
}

function calculateImageDimensions(
  imgWidth: number,
  imgHeight: number,
  pageWidth: number,
  pageHeight: number,
  fit: FitOption
): Dimensions {
  if (fit === 'stretch') {
    return { x: 0, y: 0, width: pageWidth, height: pageHeight };
  }

  const imgRatio = imgWidth / imgHeight;
  const pageRatio = pageWidth / pageHeight;

  let width: number;
  let height: number;

  if (fit === 'contain') {
    if (imgRatio > pageRatio) {
      width = pageWidth;
      height = pageWidth / imgRatio;
    } else {
      height = pageHeight;
      width = pageHeight * imgRatio;
    }
  } else {
    if (imgRatio > pageRatio) {
      height = pageHeight;
      width = pageHeight * imgRatio;
    } else {
      width = pageWidth;
      height = pageWidth / imgRatio;
    }
  }

  const x = (pageWidth - width) / 2;
  const y = (pageHeight - height) / 2;

  return { x, y, width, height };
}

export async function convertImagesToPDF(
  imageFiles: File[],
  options: ImageToPDFOptions
): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  const total = imageFiles.length;

  for (let i = 0; i < imageFiles.length; i++) {
    const imageFile = imageFiles[i];
    const imageBytes = await imageFile.arrayBuffer();

    const isPng = imageFile.type === 'image/png';
    const image = isPng
      ? await pdfDoc.embedPng(imageBytes)
      : await pdfDoc.embedJpg(imageBytes);

    const { width: imgWidth, height: imgHeight } = image;

    let pageSize: [number, number];
    if (options.pageSize === 'a4') {
      pageSize = PageSizes.A4;
    } else if (options.pageSize === 'letter') {
      pageSize = PageSizes.Letter;
    } else {
      pageSize = [imgWidth, imgHeight];
    }

    const page = pdfDoc.addPage(pageSize);
    const pageWidth = page.getWidth();
    const pageHeight = page.getHeight();

    const dims = calculateImageDimensions(imgWidth, imgHeight, pageWidth, pageHeight, options.fit);

    page.drawImage(image, {
      x: dims.x,
      y: dims.y,
      width: dims.width,
      height: dims.height,
    });

    if (options.onProgress) {
      options.onProgress(i + 1, total);
    }
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });
}
