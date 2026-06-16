import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { SITES, MAP } from '@/constants/routes';

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="container space-y-8 py-10">
      <header>
        <h1 className="font-display text-3xl font-bold text-murid-dark">{t('about.title')}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">{t('about.intro')}</p>
      </header>

      {/* Project context */}
      <section className="rounded-2xl bg-murid-light p-6">
        <h2 className="font-semibold text-murid-dark">{t('about.projectTitle')}</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">{t('about.projectCopy')}</p>
      </section>

      {/* 3 Sites */}
      <section>
        <h2 className="mb-4 font-semibold text-murid-dark">{t('about.sitesTitle')}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { name: 'Grande Mosquée de Touba', type: 'Mosquée', year: '1963' },
            { name: 'Musée Fathul Fatah — Keur Xassida yi', type: 'Musée', year: '2025' },
            { name: 'Daara Kaamil', type: 'Bibliothèque / Daara', year: '1977' },
          ].map((s) => (
            <div key={s.name} className="rounded-xl border border-murid-green/20 p-4">
              <div className="text-xs font-medium text-murid-green">
                {s.type} · {s.year}
              </div>
              <div className="mt-1 text-sm font-semibold text-murid-dark">{s.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="mb-4 font-semibold text-murid-dark">{t('about.featuresTitle')}</h2>
        <ul className="space-y-2 text-sm text-zinc-600">
          {[
            t('about.featureQR'),
            t('about.featureAudio'),
            t('about.featureOffline'),
            t('about.featureMap'),
          ].map((feat) => (
            <li key={feat} className="flex gap-2">
              <span className="text-murid-green">✓</span> {feat}
            </li>
          ))}
        </ul>
      </section>

      {/* Organizers */}
      <section className="rounded-2xl bg-murid-sand p-6">
        <h2 className="mb-2 font-semibold text-murid-dark">{t('about.organizersTitle')}</h2>
        <p className="text-sm text-zinc-600">{t('about.organizers')}</p>
      </section>

      {/* Contact */}
      <section className="rounded-2xl border p-6">
        <h2 className="mb-2 font-semibold text-murid-dark">{t('about.contactTitle')}</h2>
        <p className="text-sm text-zinc-600">{t('about.contactCopy')}</p>
      </section>

      {/* CTA */}
      <div className="flex flex-wrap gap-3">
        <Link
          to={SITES}
          className="rounded-xl bg-murid-green px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Voir les sites
        </Link>
        <Link
          to={MAP}
          className="rounded-xl border border-murid-green/30 px-5 py-2.5 text-sm font-semibold text-murid-green hover:bg-murid-green/5"
        >
          Carte interactive
        </Link>
      </div>
    </div>
  );
}
