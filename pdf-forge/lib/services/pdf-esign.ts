import { PDFDocument, rgb, degrees, StandardFonts } from 'pdf-lib';
import { Signature } from '@/lib/hooks/useSignature';

const colorMap: Record<string, { r: number; g: number; b: number }> = {
  black: { r: 0, g: 0, b: 0 },
  blue: { r: 0, g: 0.2, b: 0.8 },
  'dark-gray': { r: 0.3, g: 0.3, b: 0.3 },
  red: { r: 0.8, g: 0.1, b: 0.1 },
};

export interface ESignResult {
  blob: Blob;
  originalName: string;
  signedName: string;
}

export async function embedSignaturesIntoPDF(
  pdfFile: File,
  signatures: Signature[]
): Promise<ESignResult> {
  const arrayBuffer = await pdfFile.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer);

  // Group signatures by page
  const signaturesByPage = new Map<number, Signature[]>();
  for (const signature of signatures) {
    const pageSigs = signaturesByPage.get(signature.position.page) || [];
    pageSigs.push(signature);
    signaturesByPage.set(signature.position.page, pageSigs);
  }

  const pages = pdfDoc.getPages();

  for (const [pageNumber, pageSignatures] of Array.from(signaturesByPage.entries())) {
    const pageIndex = pageNumber - 1;
    if (pageIndex < 0 || pageIndex >= pages.length) continue;

    const page = pages[pageIndex];
    const { height: pageHeight } = page.getSize();

    for (const signature of pageSignatures) {
      // Convert position from top-left origin to bottom-left origin (PDF coordinate system)
      const x = signature.position.x;
      const y = pageHeight - signature.position.y - signature.size.height;

      if (signature.type === 'drawn' || signature.type === 'uploaded') {
        // Handle image signatures (PNG/JPG)
        try {
          const base64Data = signature.data.split(',')[1];
          if (!base64Data) continue;

          const imageBytes = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0));

          let image;
          if (signature.data.includes('image/png')) {
            image = await pdfDoc.embedPng(imageBytes);
          } else if (signature.data.includes('image/jpeg') || signature.data.includes('image/jpg')) {
            image = await pdfDoc.embedJpg(imageBytes);
          } else {
            continue;
          }

          page.drawImage(image, {
            x,
            y,
            width: signature.size.width,
            height: signature.size.height,
            rotate: degrees(signature.rotation || 0),
          });
        } catch (err) {
          console.error('Failed to embed image signature:', err);
        }
      } else if (signature.type === 'typed' || signature.type === 'date' || signature.type === 'text') {
        // Handle text signatures
        try {
          const fontSize = signature.size.height;
          const color = signature.color ? colorMap[signature.color] || colorMap.black : colorMap.black;

          // Use Helvetica as default, with support for other standard fonts
          let font = await pdfDoc.embedFont(StandardFonts.Helvetica);
          if (signature.fontFamily) {
            if (signature.fontFamily.includes('Times') || signature.fontFamily.includes('Serif')) {
              font = await pdfDoc.embedFont(StandardFonts.TimesRoman);
            } else if (signature.fontFamily.includes('Courier') || signature.fontFamily.includes('Mono')) {
              font = await pdfDoc.embedFont(StandardFonts.Courier);
            } else if (signature.fontFamily.includes('Bold')) {
              font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
            }
          }

          page.drawText(signature.data, {
            x,
            y,
            size: fontSize,
            font,
            color: rgb(color.r, color.g, color.b),
          });
        } catch (err) {
          console.error('Failed to embed text signature:', err);
        }
      }
    }
  }

  const pdfBytes = await pdfDoc.save({ useObjectStreams: true });
  const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });

  const originalName = pdfFile.name.replace(/\.pdf$/i, '');
  const signedName = `${originalName}-signed-pdfforge.pdf`;

  return {
    blob,
    originalName: pdfFile.name,
    signedName,
  };
}
