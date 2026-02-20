'use client';

import { useState, useCallback, useMemo } from 'react';
import { FileSignature, Plus, Check } from 'lucide-react';
import { useSignature } from '@/lib/hooks/useSignature';
import { embedSignaturesIntoPDF } from '@/lib/services/pdf-esign';
import FileDropzone from '../tools/FileDropzone';
import FilePreview from '../tools/FilePreview';
import ProgressBar from '../tools/ProgressBar';
import Button from '../ui/Button';
import SignaturePad from './SignaturePad';
import PDFViewer from './PDFViewer';
import DraggableSignature from './DraggableSignature';
import SignatureToolbar from './SignatureToolbar';
import ESignResults from './ESignResults';

type Status = 'idle' | 'processing' | 'success' | 'error';

interface PendingSignature {
  type: 'drawn' | 'uploaded' | 'typed';
  data: string;
  fontFamily?: string;
  color?: string;
}

export default function ESignTool() {
  const {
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
  } = useSignature();

  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [signedBlob, setSignedBlob] = useState<Blob | null>(null);
  const [pendingSignature, setPendingSignature] = useState<PendingSignature | null>(null);
  const [nameText, setNameText] = useState('');

  const currentPageSignatures = useMemo(
    () => state.signatures.filter((sig) => sig.position.page === state.currentPage),
    [state.signatures, state.currentPage]
  );

  const handleFileSelect = useCallback(
    (file: File) => {
      setPDFFile(file);
      setStatus('idle');
      setError('');
    },
    [setPDFFile]
  );

  const handleRemoveFile = useCallback(() => {
    clearAll();
    setStatus('idle');
    setError('');
    setPendingSignature(null);
  }, [clearAll]);

  const handleSignatureReady = useCallback(
    (sigData: PendingSignature) => {
      setPendingSignature(sigData);
    },
    []
  );

  const handleAddToDocument = useCallback(() => {
    if (!pendingSignature) return;

    // Center the signature on the page
    const defaultWidth = pendingSignature.type === 'typed' ? 200 : 150;
    const defaultHeight = pendingSignature.type === 'typed' ? 50 : 75;

    addSignature({
      type: pendingSignature.type,
      data: pendingSignature.data,
      position: {
        x: 100,
        y: 100,
        page: state.currentPage,
      },
      size: {
        width: defaultWidth,
        height: defaultHeight,
      },
      fontFamily: pendingSignature.fontFamily,
      color: pendingSignature.color,
    });

    setPendingSignature(null);
  }, [pendingSignature, state.currentPage, addSignature]);

  const handleAddDate = useCallback(() => {
    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    addSignature({
      type: 'date',
      data: today,
      position: {
        x: 100,
        y: 100,
        page: state.currentPage,
      },
      size: {
        width: 150,
        height: 30,
      },
      fontFamily: 'Arial',
      color: 'black',
    });
  }, [state.currentPage, addSignature]);

  const handleAddName = useCallback(() => {
    const name = prompt('Enter your name:');
    if (!name || !name.trim()) return;

    addSignature({
      type: 'text',
      data: name.trim(),
      position: {
        x: 100,
        y: 100,
        page: state.currentPage,
      },
      size: {
        width: 200,
        height: 40,
      },
      fontFamily: 'Arial',
      color: 'black',
    });
  }, [state.currentPage, addSignature]);

  const handleAddText = useCallback(() => {
    const text = prompt('Enter text:');
    if (!text || !text.trim()) return;

    addSignature({
      type: 'text',
      data: text.trim(),
      position: {
        x: 100,
        y: 100,
        page: state.currentPage,
      },
      size: {
        width: Math.max(100, text.length * 10),
        height: 30,
      },
      fontFamily: 'Arial',
      color: 'black',
    });
  }, [state.currentPage, addSignature]);

  const handleApplySignatures = useCallback(async () => {
    if (!state.pdfFile || state.signatures.length === 0) return;

    setStatus('processing');
    setError('');

    try {
      const result = await embedSignaturesIntoPDF(state.pdfFile, state.signatures);
      setSignedBlob(result.blob);
      setStatus('success');
    } catch (err) {
      console.error('Error applying signatures:', err);
      setError(err instanceof Error ? err.message : 'Failed to apply signatures');
      setStatus('error');
    }
  }, [state.pdfFile, state.signatures]);

  const handleReset = useCallback(() => {
    clearAll();
    setStatus('idle');
    setError('');
    setSignedBlob(null);
    setPendingSignature(null);
  }, [clearAll]);

  if (status === 'success' && signedBlob && state.pdfFile) {
    return (
      <ESignResults
        blob={signedBlob}
        originalName={state.pdfFile.name}
        onReset={handleReset}
      />
    );
  }

  if (status === 'processing') {
    return (
      <div className="border-3 border-neo-black bg-neo-white p-8 shadow-neo">
        <ProgressBar isIndeterminate label="Applying signatures to PDF..." />
        <p className="text-center font-body text-neo-black/70 mt-4">
          This may take a moment for large files
        </p>
      </div>
    );
  }

  if (!state.pdfFile) {
    return (
      <div className="space-y-4">
        <FileDropzone onFileSelect={handleFileSelect} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <FilePreview file={state.pdfFile} onRemove={handleRemoveFile} />

      {/* Main workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left sidebar - Signature creation */}
        <div className="lg:col-span-1 space-y-4">
          <SignaturePad onSignatureReady={handleSignatureReady} />

          {pendingSignature && (
            <div className="border-3 border-neo-black bg-neo-cyan/30 p-4">
              <p className="font-bold text-sm mb-3">Signature ready!</p>
              <Button variant="primary" size="sm" onClick={handleAddToDocument} className="w-full">
                <Plus className="w-4 h-4 mr-1" />
                Add to Document
              </Button>
            </div>
          )}

          <SignatureToolbar
            onAddDate={handleAddDate}
            onAddName={handleAddName}
            onAddText={handleAddText}
            onClearAll={clearSignatures}
            hasSignatures={state.signatures.length > 0}
          />
        </div>

        {/* Right side - PDF viewer */}
        <div className="lg:col-span-3">
          <div className="border-3 border-neo-black bg-neo-white p-4 shadow-neo">
            <PDFViewer
              file={state.pdfFile}
              currentPage={state.currentPage}
              onPageChange={setCurrentPage}
              onTotalPagesChange={setTotalPages}
            >
              {currentPageSignatures.map((signature) => (
                <DraggableSignature
                  key={signature.id}
                  signature={signature}
                  isActive={state.activeSignatureId === signature.id}
                  onActivate={() => setActiveSignature(signature.id)}
                  onUpdate={(updates) => {
                    if (updates.position) {
                      updateSignaturePosition(signature.id, updates.position);
                    }
                    if (updates.size) {
                      updateSignatureSize(signature.id, updates.size);
                    }
                  }}
                  onRemove={() => removeSignature(signature.id)}
                  scale={1.5}
                />
              ))}
            </PDFViewer>

            {error && (
              <div className="mt-4 border-3 border-neo-black bg-red-100 p-4">
                <p className="font-body font-bold text-red-600">{error}</p>
              </div>
            )}

            {state.signatures.length > 0 && (
              <div className="mt-4 pt-4 border-t-3 border-neo-black">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <p className="font-body text-sm text-neo-black/70">
                    {state.signatures.length} signature{state.signatures.length !== 1 ? 's' : ''} placed on{' '}
                    {new Set(state.signatures.map((s) => s.position.page)).size} page
                    {new Set(state.signatures.map((s) => s.position.page)).size !== 1 ? 's' : ''}
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleApplySignatures}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    Apply Signatures
                  </Button>
                </div>
              </div>
            )}

            {state.signatures.length === 0 && (
              <div className="mt-4 p-4 border-3 border-dashed border-neo-black bg-gray-50 text-center">
                <FileSignature className="w-8 h-8 mx-auto mb-2 text-neo-black/40" />
                <p className="font-body text-neo-black/60">
                  Create a signature on the left, then add it to your document
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
