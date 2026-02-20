"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils/cn";

interface SizeSelectorProps {
  value: number;
  unit: 'KB' | 'MB';
  onValueChange: (value: number) => void;
  onUnitChange: (unit: 'KB' | 'MB') => void;
  originalSize: number;
  error?: string;
}

export default function SizeSelector({
  value,
  unit,
  onValueChange,
  onUnitChange,
  originalSize,
  error,
}: SizeSelectorProps) {
  const [localValue, setLocalValue] = useState(value.toString());

  useEffect(() => {
    setLocalValue(value.toString());
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    
    const numValue = parseFloat(newValue);
    if (!isNaN(numValue) && numValue > 0) {
      onValueChange(numValue);
    }
  };

  const maxSize = unit === 'KB' 
    ? Math.floor(originalSize / 1024) 
    : Math.floor(originalSize / (1024 * 1024) * 10) / 10;

  return (
    <div className="space-y-3">
      <label className="block font-bold text-neo-black uppercase text-sm">
        Target Size
      </label>
      
      <div className="flex gap-2">
        <input
          type="number"
          value={localValue}
          onChange={handleChange}
          min={1}
          max={maxSize}
          step={unit === 'KB' ? 1 : 0.1}
          className={cn(
            "flex-1 px-4 py-3 border-3 border-neo-black bg-neo-white font-body text-neo-black focus:outline-none focus:shadow-neo-active focus:translate-x-[2px] focus:translate-y-[2px] transition-all duration-100",
            error && "border-red-500"
          )}
          placeholder={unit === 'KB' ? '100' : '1'}
        />
        
        <div className="flex border-3 border-neo-black">
          <button
            type="button"
            onClick={() => onUnitChange('KB')}
            className={cn(
              "px-4 py-3 font-bold text-sm transition-colors",
              unit === 'KB' ? "bg-neo-black text-neo-white" : "bg-neo-white text-neo-black hover:bg-gray-100"
            )}
          >
            KB
          </button>
          <button
            type="button"
            onClick={() => onUnitChange('MB')}
            className={cn(
              "px-4 py-3 font-bold text-sm transition-colors border-l-3 border-neo-black",
              unit === 'MB' ? "bg-neo-black text-neo-white" : "bg-neo-white text-neo-black hover:bg-gray-100"
            )}
          >
            MB
          </button>
        </div>
      </div>
      
      {error && (
        <p className="text-sm text-red-600 font-medium">{error}</p>
      )}
      
      <p className="text-xs text-neo-black/60">
        Original size: {unit === 'KB' ? `${Math.round(originalSize / 1024)} KB` : `${(originalSize / (1024 * 1024)).toFixed(2)} MB`}
      </p>
    </div>
  );
}
