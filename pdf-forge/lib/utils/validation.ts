export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validatePDF(file: File): ValidationResult {
  const MAX_SIZE = 100 * 1024 * 1024; // 100MB
  
  if (file.type !== 'application/pdf') {
    return { valid: false, error: 'Only PDF files are allowed' };
  }
  
  if (file.size > MAX_SIZE) {
    return { valid: false, error: 'File size exceeds 100MB limit' };
  }
  
  if (file.size === 0) {
    return { valid: false, error: 'File is empty' };
  }
  
  return { valid: true };
}
