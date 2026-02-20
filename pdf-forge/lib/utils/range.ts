export function parsePageRange(rangeStr: string, totalPages: number): number[] {
  const pages = new Set<number>();
  const parts = rangeStr.split(',');

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    if (trimmed.includes('-')) {
      const segments = trimmed.split('-');
      if (segments.length !== 2) continue;
      const start = parseInt(segments[0].trim(), 10);
      const end = parseInt(segments[1].trim(), 10);
      if (isNaN(start) || isNaN(end) || start > end) continue;
      for (let i = start; i <= end; i++) {
        if (i >= 1 && i <= totalPages) pages.add(i);
      }
    } else {
      const page = parseInt(trimmed, 10);
      if (!isNaN(page) && page >= 1 && page <= totalPages) pages.add(page);
    }
  }

  return Array.from(pages).sort((a, b) => a - b);
}

export function validateRange(rangeStr: string, totalPages: number): boolean {
  if (!rangeStr.trim()) return false;
  try {
    const pages = parsePageRange(rangeStr, totalPages);
    return pages.length > 0;
  } catch {
    return false;
  }
}
