'use client';

import { cn } from '@/lib/utils/cn';

export interface PDFToImageSettings {
  format: 'jpg' | 'png';
  quality: number;
  dpi: number;
  pageMode: 'all' | 'range';
  pageRange: string;
}

export interface ImageToPDFSettings {
  pageSize: 'a4' | 'letter' | 'original';
  fit: 'contain' | 'fill' | 'stretch';
}

interface PDFToImageOptionsProps {
  settings: PDFToImageSettings;
  totalPages: number;
  onChange: (settings: PDFToImageSettings) => void;
}

interface ImageToPDFOptionsProps {
  settings: ImageToPDFSettings;
  onChange: (settings: ImageToPDFSettings) => void;
}

function ToggleGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <p className="font-heading font-bold text-sm uppercase tracking-wide text-neo-black mb-2">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              'border-3 border-neo-black px-4 py-2 font-heading font-bold text-sm transition-all duration-100',
              value === opt.value
                ? 'bg-neo-yellow shadow-neo'
                : 'bg-neo-white hover:bg-neo-gray shadow-neo-active'
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function PDFToImageOptions({ settings, totalPages, onChange }: PDFToImageOptionsProps) {
  const qualityLabel =
    settings.quality >= 80 ? 'High' : settings.quality >= 50 ? 'Medium' : 'Low';

  return (
    <div className="space-y-5">
      <ToggleGroup
        label="Output Format"
        options={[
          { value: 'jpg', label: 'JPG' },
          { value: 'png', label: 'PNG' },
        ]}
        value={settings.format}
        onChange={(v) => onChange({ ...settings, format: v as 'jpg' | 'png' })}
      />

      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="font-heading font-bold text-sm uppercase tracking-wide text-neo-black">
            Quality
          </p>
          <span className="font-heading font-bold text-sm border-3 border-neo-black bg-neo-yellow px-2 py-0.5 shadow-neo-active">
            {qualityLabel} ({settings.quality}%)
          </span>
        </div>
        <input
          type="range"
          min={20}
          max={100}
          step={10}
          value={settings.quality}
          onChange={(e) => onChange({ ...settings, quality: Number(e.target.value) })}
          className="w-full h-3 border-3 border-neo-black bg-neo-white appearance-none cursor-pointer accent-neo-yellow"
        />
        <div className="flex justify-between mt-1">
          <span className="font-body text-xs text-neo-black/50">Low</span>
          <span className="font-body text-xs text-neo-black/50">High</span>
        </div>
      </div>

      <ToggleGroup
        label="DPI (Resolution)"
        options={[
          { value: '72', label: '72 DPI' },
          { value: '150', label: '150 DPI' },
          { value: '300', label: '300 DPI' },
        ]}
        value={String(settings.dpi)}
        onChange={(v) => onChange({ ...settings, dpi: Number(v) })}
      />

      {totalPages > 1 && (
        <ToggleGroup
          label="Pages"
          options={[
            { value: 'all', label: 'All Pages' },
            { value: 'range', label: 'Page Range' },
          ]}
          value={settings.pageMode}
          onChange={(v) => onChange({ ...settings, pageMode: v as 'all' | 'range' })}
        />
      )}

      {settings.pageMode === 'range' && totalPages > 1 && (
        <div>
          <p className="font-heading font-bold text-sm uppercase tracking-wide text-neo-black mb-2">
            Page Range
          </p>
          <input
            type="text"
            value={settings.pageRange}
            onChange={(e) => onChange({ ...settings, pageRange: e.target.value })}
            placeholder={`e.g. 1-3, 5, 7-${totalPages}`}
            className="w-full px-4 py-3 border-3 border-neo-black bg-neo-white font-body text-neo-black focus:outline-none focus:bg-neo-cyan/20 transition-colors"
          />
          <p className="font-body text-xs text-neo-black/50 mt-1">
            Separate pages with commas, use hyphens for ranges
          </p>
        </div>
      )}
    </div>
  );
}

export function ImageToPDFOptionsPanel({ settings, onChange }: ImageToPDFOptionsProps) {
  return (
    <div className="space-y-5">
      <ToggleGroup
        label="Page Size"
        options={[
          { value: 'a4', label: 'A4' },
          { value: 'letter', label: 'Letter' },
          { value: 'original', label: 'Original' },
        ]}
        value={settings.pageSize}
        onChange={(v) => onChange({ ...settings, pageSize: v as 'a4' | 'letter' | 'original' })}
      />

      <ToggleGroup
        label="Image Fit"
        options={[
          { value: 'contain', label: 'Contain' },
          { value: 'fill', label: 'Fill' },
          { value: 'stretch', label: 'Stretch' },
        ]}
        value={settings.fit}
        onChange={(v) => onChange({ ...settings, fit: v as 'contain' | 'fill' | 'stretch' })}
      />

      <div className="border-3 border-neo-black bg-neo-cyan/20 p-3">
        <p className="font-body text-sm text-neo-black">
          <strong>Contain</strong> fits the image within the page preserving aspect ratio. 
          <strong> Fill</strong> crops to fill the page. 
          <strong> Stretch</strong> distorts to fill exactly.
        </p>
      </div>
    </div>
  );
}
