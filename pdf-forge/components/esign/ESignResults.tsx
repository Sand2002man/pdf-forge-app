'use client';

import { useState } from 'react';
import { FileCheck, RotateCcw, Download } from 'lucide-react';
import { generateFilename } from '@/lib/utils/file';
import Button from '../ui/Button';
import RenameInput from '../tools/RenameInput';
import DownloadButton from '../tools/DownloadButton';

interface ESignResultsProps {
  blob: Blob;
  originalName: string;
  onReset: () => void;
}

export default function ESignResults({ blob, originalName, onReset }: ESignResultsProps) {
  const [filename, setFilename] = useState(generateFilename(originalName, ''));

  return (
    <div className="border-3 border-neo-black bg-neo-yellow p-6 shadow-neo">
      <div className="text-center mb-6">
        <div className="w-20 h-20 border-3 border-neo-black bg-neo-white mx-auto mb-4 flex items-center justify-center shadow-neo">
          <FileCheck className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="font-heading text-2xl font-black text-neo-black mb-2">
          PDF Signed Successfully!
        </h2>
        <p className="font-body text-neo-black/70">
          Your signatures have been embedded into the PDF document.
        </p>
      </div>

      <div className="space-y-4">
        <RenameInput originalName={originalName} onFilenameChange={setFilename} />

        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={onReset}
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Sign Another
          </Button>
          <DownloadButton blob={blob} filename={filename} />
        </div>
      </div>

      <div className="mt-6 p-4 border-3 border-neo-black bg-neo-white">
        <p className="font-body text-sm text-neo-black/70 text-center">
          <strong>Tip:</strong> Open the downloaded PDF in Adobe Acrobat or any PDF viewer to verify
          your signatures are properly embedded.
        </p>
      </div>
    </div>
  );
}
