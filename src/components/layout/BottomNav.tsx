import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ABOUT } from '@/constants/routes';

interface BottomNavProps {
  onScan: () => void;
}

export default function BottomNav({ onScan }: BottomNavProps) {
  const { t } = useTranslation();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 bg-white/90 backdrop-blur md:hidden" aria-label="Bottom">
      <ul className="grid grid-cols-5">
        <li>
          <NavLink to="/" end className={({ isActive }) => `flex flex-col items-center justify-center py-2 text-xs gap-0.5 ${isActive ? 'text-murid-green font-semibold' : 'text-zinc-600'}`}>
            <span>🏠</span>{t('nav.home')}
          </NavLink>
        </li>
        <li>
          <NavLink to="/sites" className={({ isActive }) => `flex flex-col items-center justify-center py-2 text-xs gap-0.5 ${isActive ? 'text-murid-green font-semibold' : 'text-zinc-600'}`}>
            <span>🕌</span>{t('nav.sites')}
          </NavLink>
        </li>
        <li className="flex items-center justify-center">
          <button
            type="button"
            onClick={onScan}
            className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-murid-green text-white shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-murid-gold"
            aria-label={t('nav.scan') || 'Scanner'}
          >
            📷
          </button>
        </li>
        <li>
          <NavLink to="/map" className={({ isActive }) => `flex flex-col items-center justify-center py-2 text-xs gap-0.5 ${isActive ? 'text-murid-green font-semibold' : 'text-zinc-600'}`}>
            <span>🗺️</span>{t('nav.map')}
          </NavLink>
        </li>
        <li>
          <NavLink to={ABOUT} className={({ isActive }) => `flex flex-col items-center justify-center py-2 text-xs gap-0.5 ${isActive ? 'text-murid-green font-semibold' : 'text-zinc-600'}`}>
            <span>ℹ️</span>{t('nav.about')}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
