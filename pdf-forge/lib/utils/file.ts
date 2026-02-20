export function generateFilename(
  originalName: string,
  customName?: string
): string {
  const sitename = 'pdfforge';
  const extension = originalName.split('.').pop() || 'pdf';
  
  if (customName?.trim()) {
    const sanitized = customName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-')
      .replace(/-+/g, '-');
    return `${sanitized}-${sitename}.${extension}`;
  }
  
  const nameWithoutExt = originalName.replace(/\.[^/.]+$/, '');
  const sanitized = nameWithoutExt
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-');
  
  return `${sanitized}-${sitename}.${extension}`;
}
