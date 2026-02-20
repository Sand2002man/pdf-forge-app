'use client';

import { useRef, useState } from 'react';
import { X, GripVertical, Image } from 'lucide-react';
import { formatFileSize } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';

interface BatchFileListProps {
  files: File[];
  onRemove: (index: number) => void;
  onReorder: (newOrder: File[]) => void;
}

export default function BatchFileList({ files, onRemove, onReorder }: BatchFileListProps) {
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const dragItem = useRef<number | null>(null);

  const totalSize = files.reduce((sum, f) => sum + f.size, 0);

  const handleDragStart = (index: number) => {
    dragItem.current = index;
    setDraggingIndex(index);
  };

  const handleDragEnter = (index: number) => {
    setDragOverIndex(index);
  };

  const handleDragEnd = () => {
    if (dragItem.current !== null && dragOverIndex !== null && dragItem.current !== dragOverIndex) {
      const newFiles = [...files];
      const dragged = newFiles.splice(dragItem.current, 1)[0];
      newFiles.splice(dragOverIndex, 0, dragged);
      onReorder(newFiles);
    }
    setDraggingIndex(null);
    setDragOverIndex(null);
    dragItem.current = null;
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="border-3 border-neo-black bg-neo-yellow px-2 py-0.5 font-heading font-bold text-sm shadow-neo-active">
            {files.length} {files.length === 1 ? 'file' : 'files'}
          </span>
          <span className="font-body text-sm text-neo-black/60">{formatFileSize(totalSize)} total</span>
        </div>
        <p className="font-body text-xs text-neo-black/50">Drag to reorder</p>
      </div>

      {files.map((file, index) => {
        const previewUrl = URL.createObjectURL(file);
        return (
          <div
            key={`${file.name}-${index}`}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()}
            className={cn(
              'border-3 border-neo-black bg-neo-white p-3 flex items-center gap-3 transition-all duration-100 cursor-grab active:cursor-grabbing',
              draggingIndex === index && 'opacity-40',
              dragOverIndex === index && draggingIndex !== index && 'border-neo-yellow bg-neo-yellow/20 translate-x-[-2px] translate-y-[-2px] shadow-neo'
            )}
          >
            <div className="text-neo-black/40 flex-shrink-0">
              <GripVertical className="w-5 h-5" />
            </div>

            <div className="w-10 h-10 border-3 border-neo-black bg-neo-gray flex-shrink-0 overflow-hidden">
              {file.type.startsWith('image/') ? (
                <img
                  src={previewUrl}
                  alt={file.name}
                  className="w-full h-full object-cover"
                  onLoad={() => URL.revokeObjectURL(previewUrl)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Image className="w-5 h-5 text-neo-black/40" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-heading font-bold text-neo-black text-sm truncate">{file.name}</p>
              <p className="font-body text-xs text-neo-black/60">{formatFileSize(file.size)}</p>
            </div>

            <span className="font-heading font-bold text-xs text-neo-black/40 flex-shrink-0">
              #{index + 1}
            </span>

            <button
              onClick={() => onRemove(index)}
              className="w-8 h-8 border-3 border-neo-black bg-neo-pink flex items-center justify-center hover:bg-neo-pink/80 transition-colors flex-shrink-0"
              aria-label={`Remove ${file.name}`}
            >
              <X className="w-4 h-4 text-neo-black" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
