'use client';

import { useState, useCallback } from 'react';
import { Type } from 'lucide-react';
import Button from '../ui/Button';

interface TypeSignatureProps {
  onSave: (dataUrl: string, fontFamily: string, color: string) => void;
}

const FONT_OPTIONS = [
  { value: 'Dancing Script', label: 'Dancing Script', category: 'cursive' },
  { value: 'Pacifico', label: 'Pacifico', category: 'handwritten' },
  { value: 'Great Vibes', label: 'Great Vibes', category: 'script' },
  { value: 'Caveat', label: 'Caveat', category: 'handwriting' },
  { value: 'Satisfy', label: 'Satisfy', category: 'casual' },
  { value: 'Kalam', label: 'Kalam', category: 'natural' },
];

const COLORS = [
  { value: 'black', label: 'Black', class: 'bg-black' },
  { value: 'blue', label: 'Blue', class: 'bg-blue-600' },
  { value: 'dark-gray', label: 'Gray', class: 'bg-gray-600' },
  { value: 'red', label: 'Red', class: 'bg-red-600' },
];

const FONT_SIZES = [
  { value: 32, label: 'Small' },
  { value: 48, label: 'Medium' },
  { value: 64, label: 'Large' },
];

export default function TypeSignature({ onSave }: TypeSignatureProps) {
  const [text, setText] = useState('');
  const [fontFamily, setFontFamily] = useState(FONT_OPTIONS[0].value);
  const [color, setColor] = useState('black');
  const [fontSize, setFontSize] = useState(48);

  const getColorClass = (colorValue: string) => {
    switch (colorValue) {
      case 'blue':
        return 'text-blue-600';
      case 'dark-gray':
        return 'text-gray-600';
      case 'red':
        return 'text-red-600';
      default:
        return 'text-black';
    }
  };

  const handleSave = useCallback(() => {
    if (!text.trim()) return;

    // Create a canvas to convert text to image
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set font and measure
    ctx.font = `${fontSize}px "${fontFamily}"`;
    const metrics = ctx.measureText(text);
    const width = Math.ceil(metrics.width) + 40;
    const height = Math.ceil(fontSize * 1.5);

    canvas.width = width;
    canvas.height = height;

    // Clear and redraw with proper dimensions
    ctx.font = `${fontSize}px "${fontFamily}"`;
    ctx.textBaseline = 'middle';

    // Set color
    switch (color) {
      case 'blue':
        ctx.fillStyle = '#0066cc';
        break;
      case 'dark-gray':
        ctx.fillStyle = '#666666';
        break;
      case 'red':
        ctx.fillStyle = '#cc3333';
        break;
      default:
        ctx.fillStyle = '#000000';
    }

    ctx.fillText(text, 20, height / 2);

    const dataUrl = canvas.toDataURL('image/png');
    onSave(dataUrl, fontFamily, color);
  }, [text, fontFamily, color, fontSize, onSave]);

  return (
    <div className="space-y-4">
      {/* Text input */}
      <div>
        <label className="block font-bold text-sm uppercase text-neo-black mb-2">
          <Type className="w-4 h-4 inline mr-1" />
          Type your signature
        </label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your name..."
          className="w-full px-4 py-3 border-3 border-neo-black bg-neo-white font-body text-neo-black placeholder:text-gray-500 focus:outline-none focus:shadow-neo-active focus:translate-x-[2px] focus:translate-y-[2px] transition-all"
        />
      </div>

      {/* Font selector */}
      <div>
        <label className="block font-bold text-sm uppercase text-neo-black mb-2">Font Style</label>
        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="w-full px-4 py-3 border-3 border-neo-black bg-neo-white font-body text-neo-black focus:outline-none focus:shadow-neo-active focus:translate-x-[2px] focus:translate-y-[2px] transition-all"
        >
          {FONT_OPTIONS.map((font) => (
            <option key={font.value} value={font.value}>
              {font.label}
            </option>
          ))}
        </select>
      </div>

      {/* Font size selector */}
      <div>
        <label className="block font-bold text-sm uppercase text-neo-black mb-2">Size</label>
        <div className="flex gap-2">
          {FONT_SIZES.map((size) => (
            <button
              key={size.value}
              onClick={() => setFontSize(size.value)}
              className={`px-3 py-1.5 border-3 border-neo-black text-sm font-bold transition-all ${
                fontSize === size.value
                  ? 'bg-neo-yellow shadow-neo'
                  : 'bg-neo-white hover:bg-neo-cyan/30'
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Color picker */}
      <div>
        <label className="block font-bold text-sm uppercase text-neo-black mb-2">Color</label>
        <div className="flex gap-2">
          {COLORS.map((c) => (
            <button
              key={c.value}
              onClick={() => setColor(c.value)}
              className={`w-10 h-10 border-3 border-neo-black transition-all ${
                color === c.value ? 'shadow-neo scale-110' : 'hover:scale-105'
              } ${c.class}`}
              aria-label={c.label}
              title={c.label}
            />
          ))}
        </div>
      </div>

      {/* Preview */}
      {text && (
        <div className="border-3 border-neo-black bg-neo-white p-6 shadow-neo">
          <p className="text-xs font-bold uppercase text-neo-black/50 mb-2">Preview</p>
          <div
            className={`text-center ${getColorClass(color)}`}
            style={{
              fontFamily: `"${fontFamily}", cursive`,
              fontSize: `${Math.min(fontSize, 48)}px`,
              lineHeight: 1.2,
            }}
          >
            {text}
          </div>
        </div>
      )}

      {/* Save button */}
      <Button
        variant="primary"
        size="sm"
        onClick={handleSave}
        disabled={!text.trim()}
        className="w-full"
      >
        Use This Signature
      </Button>
    </div>
  );
}
