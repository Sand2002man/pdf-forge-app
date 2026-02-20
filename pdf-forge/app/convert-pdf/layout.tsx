import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Convert PDF Files Online Free | PDFForge',
  description:
    'Convert PDF to JPG, PNG, or DOCX. Convert images to PDF. Fast, free, and secure — all processing happens in your browser.',
};

export default function ConvertPDFLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
