'use client';

import { PageThumbnailData } from '@/lib/hooks/usePDFThumbnails';
import PageThumbnail from './PageThumbnail';
import Button from '../ui/Button';

interface PageThumbnailGridProps {
  thumbnails: PageThumbnailData[];
  selectedPages: number[];
  onTogglePage: (pageNumber: number) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
}

export default function PageThumbnailGrid({
  thumbnails,
  selectedPages,
  onTogglePage,
  onSelectAll,
  onDeselectAll,
}: PageThumbnailGridProps) {
  const totalPages = thumbnails.length;
  const selectedCount = selectedPages.length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="font-heading font-bold text-neo-black">
          {selectedCount} of {totalPages} page{totalPages !== 1 ? 's' : ''} selected
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={onSelectAll}>
            Select All
          </Button>
          <Button variant="outline" size="sm" onClick={onDeselectAll}>
            Deselect All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {thumbnails.map((thumb) => (
          <PageThumbnail
            key={thumb.pageNumber}
            pageNumber={thumb.pageNumber}
            thumbnailUrl={thumb.thumbnailUrl}
            loading={thumb.loading}
            selected={selectedPages.includes(thumb.pageNumber)}
            onToggle={onTogglePage}
          />
        ))}
      </div>
    </div>
  );
}
