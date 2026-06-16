import React, { useEffect } from 'react';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';

export default function ScanPage() {
  const { t } = useTranslation();

  useEffect(() => {
    window.dispatchEvent(new Event('mcn:open-scanner'));
  }, []);

  return (
    <div className="container py-10">
      <h1 className="mb-4 text-2xl font-semibold">{t('scanner.title')}</h1>
      <p className="mb-6 max-w-xl text-sm text-zinc-600">
        {t('scanner.instruction')} {t('scanner.manualEntry') ? `(${t('scanner.manualEntry')})` : ''}
      </p>
      <Button onClick={() => window.dispatchEvent(new Event('mcn:open-scanner'))}>{t('home.ctaScan')}</Button>
    </div>
  );
}
