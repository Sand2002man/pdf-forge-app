'use client';

import { useState } from 'react';
import { Pencil, Upload, Type } from 'lucide-react';
import SignatureCanvas from './SignatureCanvas';
import UploadSignature from './UploadSignature';
import TypeSignature from './TypeSignature';

interface SignaturePadProps {
  onSignatureReady: (data: {
    type: 'drawn' | 'uploaded' | 'typed';
    data: string;
    fontFamily?: string;
    color?: string;
  }) => void;
}

type TabType = 'draw' | 'upload' | 'type';

const TABS: { id: TabType; label: string; icon: typeof Pencil }[] = [
  { id: 'draw', label: 'Draw', icon: Pencil },
  { id: 'upload', label: 'Upload', icon: Upload },
  { id: 'type', label: 'Type', icon: Type },
];

export default function SignaturePad({ onSignatureReady }: SignaturePadProps) {
  const [activeTab, setActiveTab] = useState<TabType>('draw');

  const handleDrawSave = (dataUrl: string) => {
    onSignatureReady({
      type: 'drawn',
      data: dataUrl,
    });
  };

  const handleUploadSave = (dataUrl: string) => {
    onSignatureReady({
      type: 'uploaded',
      data: dataUrl,
    });
  };

  const handleTypeSave = (dataUrl: string, fontFamily: string, color: string) => {
    onSignatureReady({
      type: 'typed',
      data: dataUrl,
      fontFamily,
      color,
    });
  };

  return (
    <div className="border-3 border-neo-black bg-neo-white shadow-neo">
      {/* Tab headers */}
      <div className="flex border-b-3 border-neo-black">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 font-bold text-sm uppercase transition-all ${
                activeTab === tab.id
                  ? 'bg-neo-yellow shadow-inner'
                  : 'bg-neo-white hover:bg-neo-cyan/20'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="p-4">
        {activeTab === 'draw' && <SignatureCanvas onSave={handleDrawSave} />}
        {activeTab === 'upload' && <UploadSignature onSave={handleUploadSave} />}
        {activeTab === 'type' && <TypeSignature onSave={handleTypeSave} />}
      </div>
    </div>
  );
}
