'use client';

import { Info } from 'lucide-react';

interface DOCXConverterProps {
  sourceFormat: 'pdf' | 'docx';
  targetFormat: string;
}

export default function DOCXConverter({ sourceFormat, targetFormat }: DOCXConverterProps) {
  const label = sourceFormat === 'docx' ? 'DOCX to PDF' : 'PDF to DOCX';

  return (
    <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 border-3 border-neo-black bg-neo-yellow flex items-center justify-center flex-shrink-0 shadow-neo">
          <Info className="w-6 h-6 text-neo-black" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-xl text-neo-black mb-1">{label}</h3>
          <p className="font-body text-neo-black/70">
            {sourceFormat === 'docx'
              ? 'DOCX to PDF conversion requires server-side processing.'
              : 'PDF to DOCX conversion requires server-side processing.'}
          </p>
        </div>
      </div>

      <div className="border-3 border-neo-black bg-neo-cyan/20 p-4">
        <p className="font-heading font-bold text-neo-black mb-2">Coming Soon</p>
        <p className="font-body text-sm text-neo-black/80">
          {sourceFormat === 'docx'
            ? 'DOCX → PDF conversion will be available in a future update. It requires a server-side component (LibreOffice or similar) to handle the conversion accurately.'
            : 'PDF → DOCX conversion with full formatting preservation requires server-side processing. This feature is planned for a future update.'}
        </p>
      </div>

      <div className="border-3 border-neo-black bg-neo-yellow/30 p-4">
        <p className="font-heading font-bold text-neo-black text-sm mb-1">Why server-side?</p>
        <p className="font-body text-xs text-neo-black/70">
          {targetFormat === 'pdf'
            ? 'Accurately converting DOCX files (with fonts, styles, tables, and images) requires document processing libraries that can only run on a server.'
            : 'Extracting structured text and formatting from PDF into editable DOCX format requires advanced OCR and layout analysis tools.'}
        </p>
      </div>
    </div>
  );
}
