'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import Button from '../ui/Button';

interface UploadSignatureProps {
  onSave: (dataUrl: string) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

export default function UploadSignature({ onSave }: UploadSignatureProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'Only PNG, JPG, and WebP images are allowed';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be under 5MB';
    }
    return null;
  };

  const processFile = useCallback((file: File) => {
    setError(null);

    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setPreview(dataUrl);
    };
    reader.onerror = () => {
      setError('Failed to read file');
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleClear = () => {
    setPreview(null);
    setError(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleSave = () => {
    if (preview) {
      onSave(preview);
    }
  };

  if (preview) {
    return (
      <div className="space-y-4">
        <div className="border-3 border-neo-black bg-neo-white shadow-neo p-4">
          <div className="relative">
            <img
              src={preview}
              alt="Signature preview"
              className="max-h-48 mx-auto object-contain"
            />
            <button
              onClick={handleClear}
              className="absolute -top-2 -right-2 w-8 h-8 border-3 border-neo-black bg-neo-pink flex items-center justify-center shadow-neo hover:shadow-neo-active transition-all"
              aria-label="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <Button variant="primary" size="sm" onClick={handleSave} className="w-full">
          Use This Signature
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          'border-3 border-dashed border-neo-black p-8 text-center cursor-pointer transition-all duration-200',
          isDragging
            ? 'bg-neo-yellow shadow-neo-lg translate-x-[-4px] translate-y-[-4px]'
            : 'bg-neo-white hover:bg-neo-cyan/30'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              'w-14 h-14 border-3 border-neo-black bg-neo-white flex items-center justify-center',
              isDragging && 'bg-neo-yellow'
            )}
          >
            {isDragging ? (
              <ImageIcon className="w-7 h-7 text-neo-black" />
            ) : (
              <Upload className="w-7 h-7 text-neo-black" />
            )}
          </div>

          <div className="space-y-1">
            <p className="font-heading font-bold text-neo-black">
              {isDragging ? 'Drop image here' : 'Drag & drop image'}
            </p>
            <p className="font-body text-sm text-neo-black/70">or click to browse</p>
            <p className="font-body text-xs text-neo-black/50">PNG, JPG up to 5MB</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="border-3 border-neo-black bg-red-100 p-3">
          <p className="font-body text-sm font-bold text-red-600">{error}</p>
        </div>
      )}
    </div>
  );
}
