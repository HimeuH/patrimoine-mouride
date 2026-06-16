import React, { useEffect, useMemo, useState } from 'react';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';

type BeforeInstallPromptEvent = Event & {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
};

interface AddToHomePromptProps {
  onDismiss?: () => void;
}

function isIos() {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') return false;
  const ua = navigator.userAgent || navigator.vendor;
  return /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
}

function isInStandaloneMode() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true;
}

export default function AddToHomePrompt({ onDismiss }: AddToHomePromptProps) {
  const { t } = useTranslation();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);

  useEffect(() => {
    if (isInStandaloneMode()) {
      setVisible(false);
      return;
    }

    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('mcn-a2hs-dismissed') : null;
    if (stored === 'true') {
      setHasDismissed(true);
    }
  }, []);

  useEffect(() => {
    if (hasDismissed) return;

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [hasDismissed]);

  const isIOSDevice = useMemo(() => isIos(), []);

  useEffect(() => {
    if (hasDismissed) return;
    if (isIOSDevice && !isInStandaloneMode()) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
    return;
  }, [isIOSDevice, hasDismissed]);

  const handleDismiss = () => {
    setVisible(false);
    setHasDismissed(true);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('mcn-a2hs-dismissed', 'true');
    }
    onDismiss?.();
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      handleDismiss();
      return;
    }
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        handleDismiss();
      }
    } catch (error) {
      console.debug('[a2hs] prompt error', error);
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-6">
      <div className="mx-auto max-w-md rounded-2xl border border-orange-200 bg-white p-4 shadow-xl">
        <div className="flex items-start gap-4">
          <div className="mt-1 text-2xl" aria-hidden>
            📲
          </div>
          <div className="flex-1 space-y-2 text-sm text-zinc-700">
            <p className="font-semibold text-zinc-900">
              {t('pwa.installTitle', 'Installer Ndaw sur votre écran d’accueil')}
            </p>
            {isIOSDevice ? (
              <ol className="list-decimal space-y-1 pl-5 text-xs text-zinc-600">
                <li>{t('pwa.ios.step1', 'Touchez l’icône de partage en bas de Safari.')}</li>
                <li>{t('pwa.ios.step2', 'Sélectionnez “Ajouter à l’écran d’accueil”.')}</li>
                <li>{t('pwa.ios.step3', 'Confirmez en appuyant sur “Ajouter”.')}</li>
              </ol>
            ) : (
              <p className="text-xs text-zinc-600">
                {t('pwa.android.hint', 'Touchez “Installer” pour épingler l’application sur votre écran d’accueil.')}
              </p>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              {isIOSDevice ? (
                <Button size="sm" variant="primary" onClick={handleDismiss}>
                  {t('pwa.ios.ok', 'Compris')}
                </Button>
              ) : (
                <Button size="sm" variant="primary" onClick={handleInstallClick}>
                  {t('pwa.android.install', 'Installer')}
                </Button>
              )}
              <Button size="sm" variant="ghost" onClick={handleDismiss}>
                {t('common.close', 'Fermer')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

