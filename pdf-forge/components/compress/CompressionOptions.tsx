"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { CompressionLevel } from "@/lib/services/pdf-compress";

interface CompressionOptionsProps {
  selectedLevel: CompressionLevel;
  onLevelChange: (level: CompressionLevel) => void;
}

const compressionLevels: { value: CompressionLevel; label: string; description: string }[] = [
  { value: 'low', label: 'Low', description: 'Minimal compression, best quality' },
  { value: 'medium', label: 'Medium', description: 'Balanced compression' },
  { value: 'high', label: 'High', description: 'Maximum compression, lower quality' },
  { value: 'custom', label: 'Custom', description: 'Set your target size' },
];

export default function CompressionOptions({ selectedLevel, onLevelChange }: CompressionOptionsProps) {
  return (
    <div className="space-y-3">
      <label className="block font-bold mb-4 text-neo-black uppercase text-sm">
        Compression Level
      </label>
      {compressionLevels.map((level) => (
        <button
          key={level.value}
          type="button"
          onClick={() => onLevelChange(level.value)}
          className={cn(
            "w-full p-4 border-3 border-neo-black text-left transition-all duration-100 flex items-start gap-3",
            selectedLevel === level.value
              ? "bg-neo-yellow shadow-neo"
              : "bg-neo-white shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg"
          )}
        >
          <div className={cn(
            "w-6 h-6 border-3 border-neo-black flex items-center justify-center flex-shrink-0 mt-0.5",
            selectedLevel === level.value ? "bg-neo-black" : "bg-neo-white"
          )}>
            {selectedLevel === level.value && (
              <Check className="w-4 h-4 text-neo-yellow" />
            )}
          </div>
          <div>
            <p className="font-heading font-bold text-neo-black">
              {level.label}
            </p>
            <p className="font-body text-sm text-neo-black/70">
              {level.description}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}
