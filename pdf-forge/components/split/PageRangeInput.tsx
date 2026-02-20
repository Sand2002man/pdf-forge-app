'use client';

import { useState, useEffect, useCallback } from 'react';
import { validateRange } from '@/lib/utils/range';
import { cn } from '@/lib/utils/cn';

interface PageRangeInputProps {
  value: string;
  onChange: (value: string) => void;
  totalPages: number;
}

export default function PageRangeInput({ value, onChange, totalPages }: PageRangeInputProps) {
  const [error, setError] = useState<string>('');

  const validate = useCallback(
    (val: string) => {
      if (!val.trim()) {
        setError('');
        return;
      }
      if (!validateRange(val, totalPages)) {
        setError(`Invalid range. Use format like "1-5, 8, 10-12" (pages 1–${totalPages})`);
      } else {
        setError('');
      }
    },
    [totalPages]
  );

  useEffect(() => {
    const timer = setTimeout(() => validate(value), 400);
    return () => clearTimeout(timer);
  }, [value, validate]);

  return (
    <div className="w-full space-y-2">
      <label className="block font-bold text-neo-black uppercase text-sm">
        Page Range
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`e.g. 1-3, 5, 8-10 (total: ${totalPages} pages)`}
        className={cn(
          'w-full px-4 py-3 border-3 border-neo-black bg-neo-white font-body text-neo-black placeholder:text-gray-400 focus:outline-none focus:border-dashed transition-all duration-100',
          error && 'border-red-500'
        )}
      />
      {error ? (
        <p className="text-sm text-red-600 font-medium">{error}</p>
      ) : (
        <p className="text-xs text-neo-black/60">
          Enter page numbers and ranges separated by commas. Example:{' '}
          <span className="font-mono font-bold">1-5, 8, 10-12</span>
        </p>
      )}
    </div>
  );
}
