'use client';

import { FileText, Image, FileIcon } from 'lucide-react';
import { FileType, ConversionOption, getFileTypeLabel } from '@/lib/utils/file-type';
import { cn } from '@/lib/utils/cn';

interface FormatSelectorProps {
  sourceFormat: FileType;
  conversions: ConversionOption[];
  selected: string | null;
  onSelect: (target: string) => void;
}

function FormatIcon({ type }: { type: string }) {
  if (type === 'pdf') return <FileText className="w-8 h-8 text-neo-black" />;
  if (type === 'docx') return <FileIcon className="w-8 h-8 text-neo-black" />;
  return <Image className="w-8 h-8 text-neo-black" />;
}

const formatColors: Record<string, string> = {
  pdf: 'bg-neo-pink',
  jpg: 'bg-neo-cyan',
  png: 'bg-neo-green',
  docx: 'bg-neo-yellow',
};

export default function FormatSelector({
  sourceFormat,
  conversions,
  selected,
  onSelect,
}: FormatSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'w-10 h-10 border-3 border-neo-black flex items-center justify-center shadow-neo',
            formatColors[sourceFormat] || 'bg-neo-gray'
          )}
        >
          <FormatIcon type={sourceFormat} />
        </div>
        <div>
          <p className="font-heading font-bold text-neo-black text-sm uppercase tracking-wide">
            Source Format
          </p>
          <p className="font-heading font-black text-xl text-neo-black">
            {getFileTypeLabel(sourceFormat)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {conversions.map((conv) => (
          <button
            key={conv.target}
            onClick={() => onSelect(conv.target)}
            className={cn(
              'border-3 border-neo-black p-4 text-left transition-all duration-150 shadow-neo',
              selected === conv.target
                ? 'bg-neo-yellow translate-x-[-4px] translate-y-[-4px] shadow-neo-lg'
                : 'bg-neo-white hover:bg-neo-cyan/30 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg'
            )}
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  'w-10 h-10 border-3 border-neo-black flex items-center justify-center flex-shrink-0',
                  formatColors[conv.target] || 'bg-neo-gray'
                )}
              >
                <FormatIcon type={conv.target} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-heading font-bold text-neo-black">{conv.label}</p>
                  {conv.beta && (
                    <span className="text-xs font-bold border-2 border-neo-black bg-neo-pink px-1.5 py-0.5 uppercase">
                      Beta
                    </span>
                  )}
                </div>
                <p className="font-body text-sm text-neo-black/70">{conv.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
