export type FileType = 'pdf' | 'jpg' | 'png' | 'docx';

export interface ConversionOption {
  target: string;
  label: string;
  description: string;
  beta?: boolean;
}

export function detectFileType(file: File): FileType {
  if (file.type === 'application/pdf') return 'pdf';
  if (file.type === 'image/jpeg') return 'jpg';
  if (file.type === 'image/png') return 'png';
  if (
    file.type ===
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return 'docx';
  }
  throw new Error('Unsupported file type');
}

export function getValidConversions(fileType: FileType): ConversionOption[] {
  const conversions: Record<FileType, ConversionOption[]> = {
    pdf: [
      { target: 'jpg', label: 'PDF to JPG', description: 'Convert pages to JPG images' },
      { target: 'png', label: 'PDF to PNG', description: 'Convert pages to PNG images' },
      {
        target: 'docx',
        label: 'PDF to Word',
        description: 'Convert to editable DOCX',
        beta: true,
      },
    ],
    jpg: [{ target: 'pdf', label: 'JPG to PDF', description: 'Combine images into PDF' }],
    png: [{ target: 'pdf', label: 'PNG to PDF', description: 'Combine images into PDF' }],
    docx: [
      {
        target: 'pdf',
        label: 'Word to PDF',
        description: 'Convert DOCX to PDF',
        beta: true,
      },
    ],
  };

  return conversions[fileType] || [];
}

export function getFileTypeLabel(fileType: FileType): string {
  const labels: Record<FileType, string> = {
    pdf: 'PDF',
    jpg: 'JPG',
    png: 'PNG',
    docx: 'DOCX',
  };
  return labels[fileType];
}

export function isImageType(fileType: FileType): boolean {
  return fileType === 'jpg' || fileType === 'png';
}
