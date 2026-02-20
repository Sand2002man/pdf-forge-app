'use client';

import { cn } from '@/lib/utils/cn';

interface PageThumbnailProps {
  pageNumber: number;
  thumbnailUrl: string | null;
  loading: boolean;
  selected: boolean;
  onToggle: (pageNumber: number) => void;
}

export default function PageThumbnail({
  pageNumber,
  thumbnailUrl,
  loading,
  selected,
  onToggle,
}: PageThumbnailProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(pageNumber)}
      className={cn(
        'relative flex flex-col items-center border-3 border-neo-black bg-neo-white shadow-neo transition-all duration-150 p-2 cursor-pointer group',
        selected
          ? 'bg-neo-cyan translate-x-[-2px] translate-y-[-2px] shadow-neo-lg'
          : 'hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg'
      )}
    >
      <div className="relative w-full aspect-[3/4] border-2 border-neo-black overflow-hidden bg-neo-gray flex items-center justify-center">
        {loading ? (
          <div className="w-full h-full bg-neo-gray animate-pulse" />
        ) : thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={`Page ${pageNumber}`}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-neo-black/40 text-xs font-body">No preview</div>
        )}

        {selected && (
          <div className="absolute inset-0 bg-neo-cyan/20 flex items-center justify-center">
            <div className="w-6 h-6 border-3 border-neo-black bg-neo-cyan flex items-center justify-center shadow-neo">
              <svg className="w-3 h-3 text-neo-black" fill="none" viewBox="0 0 12 10">
                <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        )}
      </div>

      <span className={cn(
        'mt-1.5 font-heading font-bold text-xs text-neo-black',
        selected && 'text-neo-black'
      )}>
        Page {pageNumber}
      </span>
    </button>
  );
}
