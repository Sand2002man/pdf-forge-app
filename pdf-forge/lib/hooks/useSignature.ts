'use client';

import { useState, useCallback } from 'react';

export interface Signature {
  id: string;
  type: 'drawn' | 'uploaded' | 'typed' | 'date' | 'text';
  data: string;
  position: {
    x: number;
    y: number;
    page: number;
  };
  size: {
    width: number;
    height: number;
  };
  rotation?: number;
  fontFamily?: string;
  color?: string;
}

export interface ESignState {
  pdfFile: File | null;
  signatures: Signature[];
  activeSignatureId: string | null;
  currentPage: number;
  totalPages: number;
}

export interface UseSignatureReturn {
  state: ESignState;
  setPDFFile: (file: File | null) => void;
  addSignature: (signature: Omit<Signature, 'id'>) => string;
  removeSignature: (id: string) => void;
  updateSignaturePosition: (id: string, position: Signature['position']) => void;
  updateSignatureSize: (id: string, size: Signature['size']) => void;
  setActiveSignature: (id: string | null) => void;
  setCurrentPage: (page: number) => void;
  setTotalPages: (pages: number) => void;
  clearSignatures: () => void;
  clearAll: () => void;
}

export function useSignature(): UseSignatureReturn {
  const [state, setState] = useState<ESignState>({
    pdfFile: null,
    signatures: [],
    activeSignatureId: null,
    currentPage: 1,
    totalPages: 0,
  });

  const setPDFFile = useCallback((file: File | null) => {
    setState((prev) => ({
      ...prev,
      pdfFile: file,
      signatures: [],
      activeSignatureId: null,
      currentPage: 1,
    }));
  }, []);

  const addSignature = useCallback((signature: Omit<Signature, 'id'>): string => {
    const id = `sig-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newSignature: Signature = {
      ...signature,
      id,
    };

    setState((prev) => ({
      ...prev,
      signatures: [...prev.signatures, newSignature],
      activeSignatureId: id,
    }));

    return id;
  }, []);

  const removeSignature = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      signatures: prev.signatures.filter((sig) => sig.id !== id),
      activeSignatureId: prev.activeSignatureId === id ? null : prev.activeSignatureId,
    }));
  }, []);

  const updateSignaturePosition = useCallback((id: string, position: Signature['position']) => {
    setState((prev) => ({
      ...prev,
      signatures: prev.signatures.map((sig) =>
        sig.id === id ? { ...sig, position } : sig
      ),
    }));
  }, []);

  const updateSignatureSize = useCallback((id: string, size: Signature['size']) => {
    setState((prev) => ({
      ...prev,
      signatures: prev.signatures.map((sig) =>
        sig.id === id ? { ...sig, size } : sig
      ),
    }));
  }, []);

  const setActiveSignature = useCallback((id: string | null) => {
    setState((prev) => ({
      ...prev,
      activeSignatureId: id,
    }));
  }, []);

  const setCurrentPage = useCallback((page: number) => {
    setState((prev) => ({
      ...prev,
      currentPage: page,
    }));
  }, []);

  const setTotalPages = useCallback((pages: number) => {
    setState((prev) => ({
      ...prev,
      totalPages: pages,
    }));
  }, []);

  const clearSignatures = useCallback(() => {
    setState((prev) => ({
      ...prev,
      signatures: [],
      activeSignatureId: null,
    }));
  }, []);

  const clearAll = useCallback(() => {
    setState({
      pdfFile: null,
      signatures: [],
      activeSignatureId: null,
      currentPage: 1,
      totalPages: 0,
    });
  }, []);

  return {
    state,
    setPDFFile,
    addSignature,
    removeSignature,
    updateSignaturePosition,
    updateSignatureSize,
    setActiveSignature,
    setCurrentPage,
    setTotalPages,
    clearSignatures,
    clearAll,
  };
}
