"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, FileText } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface FileDropzoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export default function FileDropzone({ onFileSelect, disabled }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (disabled) return;

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [disabled, onFileSelect]);

  const handleClick = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "border-3 border-dashed border-neo-black p-8 md:p-12 text-center cursor-pointer transition-all duration-200",
        isDragging 
          ? "bg-neo-yellow shadow-neo-lg translate-x-[-4px] translate-y-[-4px]" 
          : "bg-neo-white hover:bg-neo-cyan/30",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />
      
      <div className="flex flex-col items-center gap-4">
        <div className={cn(
          "w-16 h-16 md:w-20 md:h-20 border-3 border-neo-black bg-neo-white flex items-center justify-center shadow-neo",
          isDragging && "bg-neo-yellow"
        )}>
          {isDragging ? (
            <FileText className="w-8 h-8 md:w-10 md:h-10 text-neo-black" />
          ) : (
            <Upload className="w-8 h-8 md:w-10 md:h-10 text-neo-black" />
          )}
        </div>
        
        <div className="space-y-2">
          <p className="font-heading font-bold text-lg md:text-xl text-neo-black">
            {isDragging ? "Drop your PDF here" : "Drag & drop your PDF here"}
          </p>
          <p className="font-body text-sm md:text-base text-neo-black/70">
            or click to browse files
          </p>
          <p className="font-body text-xs text-neo-black/50 mt-2">
            Maximum file size: 100MB (client-side processing works best under 10MB)
          </p>
        </div>
      </div>
    </div>
  );
}
