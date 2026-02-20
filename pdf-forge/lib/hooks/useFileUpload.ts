import { useState, useCallback } from 'react';
import { validatePDF, ValidationResult } from '@/lib/utils/validation';

export interface UseFileUploadReturn {
  file: File | null;
  error: string | null;
  handleFileSelect: (files: FileList | null) => void;
  removeFile: () => void;
  isValidating: boolean;
}

export function useFileUpload(): UseFileUploadReturn {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleFileSelect = useCallback((files: FileList | null) => {
    setError(null);
    setIsValidating(true);
    
    if (!files || files.length === 0) {
      setError('No file selected');
      setIsValidating(false);
      return;
    }

    const selectedFile = files[0];
    const validation: ValidationResult = validatePDF(selectedFile);

    if (!validation.valid) {
      setError(validation.error || 'Invalid file');
      setFile(null);
      setIsValidating(false);
      return;
    }

    setFile(selectedFile);
    setIsValidating(false);
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
    setError(null);
  }, []);

  return {
    file,
    error,
    handleFileSelect,
    removeFile,
    isValidating,
  };
}
