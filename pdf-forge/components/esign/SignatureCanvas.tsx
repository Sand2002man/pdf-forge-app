'use client';

import { useRef, useState, useCallback } from 'react';
import { Trash2, Check } from 'lucide-react';
import SignaturePad from 'react-signature-canvas';
import Button from '../ui/Button';

interface SignatureCanvasProps {
  onSave: (dataUrl: string) => void;
}

const PEN_THICKNESS = [
  { value: 2, label: 'Thin' },
  { value: 4, label: 'Medium' },
  { value: 6, label: 'Thick' },
];

export default function SignatureCanvas({ onSave }: SignatureCanvasProps) {
  const sigPadRef = useRef<SignaturePad>(null);
  const [penThickness, setPenThickness] = useState(4);
  const [hasContent, setHasContent] = useState(false);

  const handleClear = useCallback(() => {
    sigPadRef.current?.clear();
    setHasContent(false);
  }, []);

  const handleSave = useCallback(() => {
    if (sigPadRef.current && !sigPadRef.current.isEmpty()) {
      const dataUrl = sigPadRef.current.toDataURL('image/png');
      onSave(dataUrl);
    }
  }, [onSave]);

  const handleBeginStroke = useCallback(() => {
    setHasContent(true);
  }, []);

  return (
    <div className="space-y-4">
      {/* Pen thickness selector */}
      <div className="flex items-center gap-3">
        <span className="font-bold text-sm uppercase text-neo-black">Pen:</span>
        <div className="flex gap-2">
          {PEN_THICKNESS.map((thickness) => (
            <button
              key={thickness.value}
              onClick={() => setPenThickness(thickness.value)}
              className={`px-3 py-1.5 border-3 border-neo-black text-sm font-bold transition-all ${
                penThickness === thickness.value
                  ? 'bg-neo-yellow shadow-neo'
                  : 'bg-neo-white hover:bg-neo-cyan/30'
              }`}
            >
              {thickness.label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas container */}
      <div className="border-3 border-neo-black bg-neo-white shadow-neo p-1">
        <SignaturePad
          ref={sigPadRef}
          canvasProps={{
            className: 'w-full h-48 bg-white cursor-crosshair touch-none',
            style: { width: '100%', height: '192px' },
          }}
          dotSize={penThickness}
          minWidth={penThickness}
          maxWidth={penThickness}
          throttle={16}
          onBegin={handleBeginStroke}
          backgroundColor="rgba(255,255,255,1)"
          penColor="rgb(0,0,0)"
        />
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={handleClear}
          className="flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={handleSave}
          disabled={!hasContent}
          className="flex items-center gap-2 flex-1"
        >
          <Check className="w-4 h-4" />
          Use Signature
        </Button>
      </div>
    </div>
  );
}
