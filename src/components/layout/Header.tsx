import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { LanguageSwitcher } from '@/features/language-switcher';

export default function Header() {
  const { t } = useTranslation();
  const [hidden, setHidden] = useState(false);
  const [prevY, setPrevY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > prevY && y > 32);
      setPrevY(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [prevY]);

  return (
    <header className={`sticky top-0 z-40 transition-transform ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
      <div className="backdrop-blur glass-effect border-b border-zinc-200">
        <div className="container flex h-14 items-center justify-between">
          <Link to="/" className="flex items-center gap-2" aria-label={t('common.appName')}>
            <div className="h-8 w-8 rounded bg-murid-green" />
            <span className="font-display text-xl text-murid-green">Patrimoine Mouride</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="Main">
            <NavLink to="/" className={({ isActive }) => isActive ? 'text-murid-green font-semibold' : 'text-zinc-700'}>{t('nav.home')}</NavLink>
            <NavLink to="/sites" className={({ isActive }) => isActive ? 'text-murid-green font-semibold' : 'text-zinc-700'}>{t('nav.sites')}</NavLink>
            <NavLink to="/map" className={({ isActive }) => isActive ? 'text-murid-green font-semibold' : 'text-zinc-700'}>{t('nav.map')}</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
