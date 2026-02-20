'use client';

import { Calendar, User, Type, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

interface SignatureToolbarProps {
  onAddDate: () => void;
  onAddName: () => void;
  onAddText: () => void;
  onClearAll: () => void;
  hasSignatures: boolean;
}

export default function SignatureToolbar({
  onAddDate,
  onAddName,
  onAddText,
  onClearAll,
  hasSignatures,
}: SignatureToolbarProps) {
  return (
    <div className="border-3 border-neo-black bg-neo-white p-4 shadow-neo">
      <h3 className="font-heading font-bold text-lg mb-3 text-neo-black">Quick Fields</h3>
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={onAddDate}
          className="flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          Add Date
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={onAddName}
          className="flex items-center justify-center gap-2"
        >
          <User className="w-4 h-4" />
          Add Name
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onAddText}
          className="flex items-center justify-center gap-2"
        >
          <Type className="w-4 h-4" />
          Add Text
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onClearAll}
          disabled={!hasSignatures}
          className="flex items-center justify-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Clear All
        </Button>
      </div>
    </div>
  );
}
