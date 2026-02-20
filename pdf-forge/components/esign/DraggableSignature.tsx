'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { X, Move } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Signature } from '@/lib/hooks/useSignature';

interface DraggableSignatureProps {
  signature: Signature;
  isActive: boolean;
  onActivate: () => void;
  onUpdate: (updates: Partial<Signature>) => void;
  onRemove: () => void;
  scale: number;
}

export default function DraggableSignature({
  signature,
  isActive,
  onActivate,
  onUpdate,
  onRemove,
  scale,
}: DraggableSignatureProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const elementRef = useRef<HTMLDivElement>(null);

  // Handle drag start
  const handleMouseDown = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onActivate();

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      setDragOffset({
        x: clientX - signature.position.x * scale,
        y: clientY - signature.position.y * scale,
      });
      setIsDragging(true);
    },
    [signature.position, scale, onActivate]
  );

  // Handle resize start
  const handleResizeStart = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onActivate();
      setIsResizing(true);
    },
    [onActivate]
  );

  // Handle mouse/touch move
  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const handleMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (isDragging) {
        const newX = (clientX - dragOffset.x) / scale;
        const newY = (clientY - dragOffset.y) / scale;

        onUpdate({
          position: {
            ...signature.position,
            x: Math.max(0, newX),
            y: Math.max(0, newY),
          },
        });
      } else if (isResizing) {
        const rect = elementRef.current?.getBoundingClientRect();
        if (rect) {
          const newWidth = Math.max(50, (clientX - rect.left) / scale);
          const newHeight = Math.max(30, (clientY - rect.top) / scale);

          onUpdate({
            size: {
              width: newWidth,
              height: newHeight,
            },
          });
        }
      }
    };

    const handleEnd = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleMove);
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, isResizing, dragOffset, scale, signature.position, onUpdate]);

  const isTextSignature =
    signature.type === 'typed' || signature.type === 'date' || signature.type === 'text';

  return (
    <div
      ref={elementRef}
      className={cn(
        'absolute select-none',
        isActive && 'z-50',
        !isActive && 'z-10',
        (isDragging || isResizing) && 'cursor-grabbing'
      )}
      style={{
        left: signature.position.x * scale,
        top: signature.position.y * scale,
        width: signature.size.width * scale,
        height: signature.size.height * scale,
        transform: signature.rotation ? `rotate(${signature.rotation}deg)` : undefined,
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
    >
      {/* Signature content */}
      <div
        className={cn(
          'w-full h-full overflow-hidden',
          isActive && 'ring-2 ring-neo-cyan ring-offset-2',
          isTextSignature ? 'flex items-center justify-center' : ''
        )}
        style={
          isTextSignature
            ? {
                fontFamily: signature.fontFamily || 'cursive',
                fontSize: `${signature.size.height * scale * 0.8}px`,
                color:
                  signature.color === 'blue'
                    ? '#0066cc'
                    : signature.color === 'dark-gray'
                      ? '#666666'
                      : signature.color === 'red'
                        ? '#cc3333'
                        : '#000000',
              }
            : undefined
        }
      >
        {isTextSignature ? (
          <span className="whitespace-nowrap">{signature.data}</span>
        ) : (
          <img
            src={signature.data}
            alt="Signature"
            className="w-full h-full object-contain pointer-events-none"
            draggable={false}
          />
        )}
      </div>

      {/* Active state controls */}
      {isActive && (
        <>
          {/* Delete button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="absolute -top-3 -right-3 w-7 h-7 border-3 border-neo-black bg-neo-pink flex items-center justify-center shadow-neo hover:shadow-neo-active transition-all z-20"
            aria-label="Remove signature"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Move handle */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 border-3 border-neo-black bg-neo-yellow flex items-center justify-center shadow-neo cursor-move">
            <Move className="w-4 h-4" />
          </div>

          {/* Resize handle */}
          <div
            onMouseDown={handleResizeStart}
            onTouchStart={handleResizeStart}
            className="absolute -bottom-3 -right-3 w-6 h-6 border-3 border-neo-black bg-neo-cyan flex items-center justify-center shadow-neo cursor-nwse-resize z-20"
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              className="pointer-events-none"
            >
              <path d="M1 9L9 1" stroke="black" strokeWidth="2" />
              <path d="M5 9L9 5" stroke="black" strokeWidth="2" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
