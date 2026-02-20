"use client";

interface ProgressBarProps {
  progress?: number;
  isIndeterminate?: boolean;
  label?: string;
}

export default function ProgressBar({ 
  progress = 0, 
  isIndeterminate = false,
  label 
}: ProgressBarProps) {
  return (
    <div className="w-full">
      {label && (
        <p className="font-body font-medium text-neo-black mb-2 text-center">
          {label}
        </p>
      )}
      <div className="h-4 border-3 border-neo-black bg-neo-white overflow-hidden">
        {isIndeterminate ? (
          <div className="h-full bg-neo-cyan animate-pulse w-full" />
        ) : (
          <div 
            className="h-full bg-neo-yellow transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        )}
      </div>
      {!isIndeterminate && (
        <p className="font-body text-sm text-neo-black/70 text-center mt-1">
          {progress}%
        </p>
      )}
    </div>
  );
}
