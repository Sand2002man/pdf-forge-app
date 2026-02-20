'use client';

import { SplitMode } from '@/lib/services/pdf-split';
import { cn } from '@/lib/utils/cn';

interface SplitModeOption {
  value: SplitMode;
  label: string;
  description: string;
}

const MODES: SplitModeOption[] = [
  {
    value: 'extract-selected',
    label: 'Extract Selected Pages',
    description: 'Create one PDF from the pages you clicked',
  },
  {
    value: 'split-range',
    label: 'Split by Page Range',
    description: 'Specify exact pages using range syntax',
  },
  {
    value: 'split-every-n',
    label: 'Split Every N Pages',
    description: 'Divide the document into equal chunks',
  },
  {
    value: 'extract-all-separate',
    label: 'Extract All Pages Separately',
    description: 'Each page becomes its own PDF file',
  },
];

interface SplitOptionsProps {
  mode: SplitMode;
  onModeChange: (mode: SplitMode) => void;
}

export default function SplitOptions({ mode, onModeChange }: SplitOptionsProps) {
  return (
    <div className="space-y-3">
      <p className="font-bold text-neo-black uppercase text-sm">Split Mode</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MODES.map((option) => {
          const isSelected = mode === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onModeChange(option.value)}
              className={cn(
                'flex items-start gap-3 p-4 border-3 border-neo-black text-left transition-all duration-150',
                isSelected
                  ? 'bg-neo-yellow shadow-neo translate-x-[-2px] translate-y-[-2px] shadow-neo-lg'
                  : 'bg-neo-white shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-lg'
              )}
            >
              <div className={cn(
                'mt-0.5 w-4 h-4 border-3 border-neo-black rounded-full flex-shrink-0 flex items-center justify-center',
                isSelected ? 'bg-neo-black' : 'bg-neo-white'
              )}>
                {isSelected && (
                  <div className="w-1.5 h-1.5 rounded-full bg-neo-yellow" />
                )}
              </div>
              <div>
                <p className="font-heading font-bold text-neo-black text-sm">{option.label}</p>
                <p className="font-body text-xs text-neo-black/70 mt-0.5">{option.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
