import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Split & Extract PDF Pages Online Free | PDFForge',
  description:
    'Split PDF files into separate pages, extract specific pages, or split by page range — all free and processed in your browser. No signup required.',
};

export default function SplitPDFLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
