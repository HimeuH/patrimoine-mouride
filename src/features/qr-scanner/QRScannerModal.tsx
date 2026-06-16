import React, { useEffect, useMemo, useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';
import { useQRScanner } from './useQRScanner';

// Heritage QR codes matching src/data/objects.json
const DEMO_CODES = [
  'GMT-001', 'GMT-002', 'GMT-003', 'GMT-004',
  'GMT-005', 'GMT-006', 'GMT-007', 'GMT-008',
  'KXY-001', 'KXY-002', 'KXY-003', 'KXY-004',
  'DK-001',  'DK-002',  'DK-003',  'DK-004',
];

interface Props {
  open: boolean;
  onClose: () => void;
  onResult: (code: string) => void;
}

export default function QRScannerModal({ open, onClose, onResult }: Props) {
  const { t } = useTranslation();
  const [manual, setManual] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { containerId, startScanner, stopScanner, status, error, permissionStatus, lastResult, decodeFile } = useQRScanner();

  useEffect(() => {
    if (!open) return;
    startScanner();
    return () => {
      stopScanner();
    };
  }, [open, startScanner, stopScanner]);

  useEffect(() => {
    if (!lastResult) return;
    stopScanner();
    onResult(lastResult);
  }, [lastResult, onResult, stopScanner]);

  const statusLabel = useMemo(() => {
    switch (status) {
      case 'initializing':
        return t('scanner.status.initializing', 'Initialisation de la caméra…');
      case 'scanning':
        return t('scanner.status.scanning', 'Scannez le QR code');
      case 'stopped':
        return t('scanner.status.stopped', 'Scanner en pause');
      case 'error':
        return t('scanner.status.error', 'Impossible de démarrer le scanner');
      default:
        return '';
    }
  }, [status, t]);

  const permissionMessage = useMemo(() => {
    if (permissionStatus === 'denied') {
      return t(
        'scanner.permissionHint',
        'Autorisez l’accès à la caméra dans les réglages de votre navigateur pour scanner les œuvres.',
      );
    }
    return null;
  }, [permissionStatus, t]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (!selected) {
      setFile(null);
      setPreviewUrl(null);
      return;
    }
    setFile(selected);
    const url = URL.createObjectURL(selected);
    setPreviewUrl(url);
    try {
      await stopScanner();
      const result = await decodeFile(selected);
      if (result) {
        onResult(result);
      }
    } catch (err) {
      console.debug('[qr-scan] decode error', err);
    }
  };
  
  return (
    <Modal open={open} onClose={onClose} title={t('scanner.title') || 'Scan'}>
      <div className="space-y-4">
        <div className="rounded-2xl border bg-black/5 p-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/80 text-white">
            <div id={containerId} className="absolute inset-0" />
            {status !== 'scanning' && (
              <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-white/80" aria-live="polite">
                <span>{statusLabel || t('scanner.instruction')}</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-6 top-1/2 h-10 -translate-y-1/2 rounded-full border border-white/20">
              <div className="absolute inset-x-0 top-0 h-px animate-[pulse_1.5s_ease-in-out_infinite] bg-emerald-400/70" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-zinc-300 p-4">
          <label className="text-sm font-medium text-zinc-700">{t('scanner.uploadLabel', 'Importer depuis la galerie')}</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="text-sm"
            aria-label={t('scanner.uploadLabel', 'Importer depuis la galerie')}
          />
          {previewUrl ? (
            <div className="overflow-hidden rounded-xl border">
              <img src={previewUrl} alt="QR preview" className="max-h-40 w-full object-contain" />
            </div>
          ) : null}
          <p className="text-xs text-zinc-500">
            {t('scanner.uploadHint', 'Choisissez une image contenant un QR code pour le décoder.')}
          </p>
        </div>
        {permissionMessage && <p className="text-sm text-amber-700" role="status">{permissionMessage}</p>}
        {error && (
          <p className="text-sm text-red-700" role="alert">
            {error}
          </p>
        )}
        <div className="flex gap-2" role="group" aria-label={t('scanner.manualEntry') || 'Manual entry'}>
          <input
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            placeholder={t('scanner.manualEntry') || 'Manual entry'}
            className="flex-1 rounded-xl border px-3 py-2"
            aria-label={t('scanner.manualEntry') || 'Manual entry'}
          />
          <Button onClick={() => manual && onResult(manual.trim())}>{t('common.retry')}</Button>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-zinc-700">{t('scanner.demoCodes')}</p>
          <div className="flex flex-wrap gap-2">
            {DEMO_CODES.map((c) => (
              <button
                key={c}
                onClick={() => onResult(c)}
                className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100"
                aria-label={`${t('scanner.manualEntry')} ${c}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-end">
          <Button variant="outline" onClick={onClose}>{t('common.close')}</Button>
        </div>
      </div>
    </Modal>
  );
}
