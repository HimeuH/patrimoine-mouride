import React, { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const LANGS = [
  { code: 'fr', label: 'Français', flag: '🇫🇷', english: 'French' },
  { code: 'en', label: 'English', flag: '🇬🇧', english: 'English' },
  { code: 'wo', label: 'Wolof', flag: '🇸🇳', english: 'Wolof' }
] as const;

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuId = 'language-menu';

  const chosen = LANGS.find((l) => l.code === current) ?? LANGS[0];

  useEffect(() => {
    if (!open) return undefined;

    const handlePointer = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointer);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('pointerdown', handlePointer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        className="rounded-xl border bg-white px-3 py-2 text-sm shadow-sm"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t('nav.language') || 'Language'}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="mr-2">{chosen.flag}</span>{chosen.code.toUpperCase()}
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute right-0 mt-2 w-56 rounded-xl border bg-white p-2 shadow-lg"
            role="menu"
            id={menuId}
          >
            {LANGS.map((l) => (
              <li key={l.code}>
                <button
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-zinc-50"
                  role="menuitemradio"
                  aria-checked={l.code === current}
                  onClick={() => {
                    setLanguage(l.code as any);
                    i18n.changeLanguage(l.code);
                    setOpen(false);
                  }}
                >
                  <span className="text-lg" aria-hidden>{l.flag}</span>
                  <div>
                    <div className="text-sm font-medium">{l.label}</div>
                    <div className="text-xs text-zinc-500">{l.english}</div>
                  </div>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
