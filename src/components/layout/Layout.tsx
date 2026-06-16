import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore, useHeritageStore } from '@/stores';
import { useNavigate } from 'react-router-dom';
import { QRScannerModal } from '@/features/qr-scanner';
import type { HeritageObject } from '@/types';
import { objectUrl } from '@/constants/routes';
import Header from './Header';
import BottomNav from './BottomNav';
import AddToHomePrompt from '../pwa/AddToHomePrompt';

export default function Layout({ children }: { children: React.ReactNode }) {
  const language = useAppStore((s) => s.language);
  const theme = useAppStore((s) => s.theme);
  const isOnline = useAppStore((s) => s.isOnline);
  const objects = useHeritageStore((s) => s.objects);
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const [scannerOpen, setScannerOpen] = useState(false);

  useEffect(() => {
    const openScanner = () => setScannerOpen(true);
    window.addEventListener('mcn:open-scanner', openScanner);
    return () => window.removeEventListener('mcn:open-scanner', openScanner);
  }, []);

  useEffect(() => {
    if (language && i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="min-h-screen bg-murid-light">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 rounded bg-white px-3 py-2"
      >
        {t('accessibility.skipToContent')}
      </a>
      <Header />
      {!isOnline && <OfflineBanner message={t('common.offline')} />}
      <main id="main" className="pb-16 md:pb-0">
        {children}
      </main>
      <BottomNav onScan={() => setScannerOpen(true)} />
      <AddToHomePrompt />
      <QRScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onResult={(code) => {
          const target = resolveObjectByCode(code, objects);
          if (target) {
            setScannerOpen(false);
            navigate(objectUrl(target.id));
          } else {
            alert(t('scanner.invalidCode'));
          }
        }}
      />
    </div>
  );
}

/** Resolve a scanned QR code / URL / id to a HeritageObject. */
function resolveObjectByCode(input: string, objects: HeritageObject[]): HeritageObject | null {
  const code = input.trim();
  if (!code) return null;

  const normalized = code.toUpperCase();

  // Exact QR code match (e.g. "GMT-001")
  const byQr = objects.find((o) => o.qrCode.toUpperCase() === normalized);
  if (byQr) return byQr;

  // Exact id match (e.g. "gmt-minaret-lamp-fall")
  const lower = code.toLowerCase();
  const byId = objects.find((o) => o.id.toLowerCase() === lower);
  if (byId) return byId;

  // URL match — extract /object/<id> or last path segment as QR code
  if (/^https?:\/\//i.test(code)) {
    try {
      const url = new URL(code);
      const segments = url.pathname.split('/').filter(Boolean);
      const objectIndex = segments.findIndex((s) => s === 'object');
      const idSegment = objectIndex >= 0 ? segments[objectIndex + 1] : segments[segments.length - 1];
      if (idSegment) {
        const match = objects.find(
          (o) =>
            o.id.toLowerCase() === idSegment.toLowerCase() ||
            o.qrCode.toUpperCase() === idSegment.toUpperCase(),
        );
        if (match) return match;
      }
    } catch {
      /* ignore malformed URLs */
    }
  }

  return null;
}

function OfflineBanner({ message }: { message: string }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="bg-amber-100 text-sm text-amber-900" role="status">
      <div className="container flex items-center justify-between gap-3 py-2">
        <span className="flex items-center gap-2">
          <span aria-hidden>⚠️</span>
          {message}
        </span>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="rounded-lg border border-amber-300 px-2 py-1 text-xs font-medium text-amber-900 transition hover:bg-amber-200"
        >
          OK
        </button>
      </div>
    </div>
  );
}
