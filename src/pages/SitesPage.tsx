import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Card } from '@/components/ui';
import { useHeritageStore } from '@/stores';
import { sites as seedSites, objects as seedObjects } from '@/data';
import { siteUrl } from '@/constants/routes';
import type { Language, SiteType } from '@/types';

type Filter = 'all' | SiteType;

const FILTERS: Array<{ key: Filter; i18nKey: string }> = [
  { key: 'all', i18nKey: 'sites.filter.all' },
  { key: 'mosquée', i18nKey: 'sites.filter.mosquée' },
  { key: 'musée', i18nKey: 'sites.filter.musée' },
  { key: 'bibliothèque', i18nKey: 'sites.filter.bibliothèque' },
];

export default function SitesPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Language;
  const [filter, setFilter] = useState<Filter>('all');

  const setSites = useHeritageStore((s) => s.setSites);
  const setObjects = useHeritageStore((s) => s.setObjects);
  const sites = useHeritageStore((s) => s.sites);

  useEffect(() => {
    if (!sites.length) {
      setSites(seedSites as any);
      setObjects(seedObjects as any);
    }
  }, [sites.length, setSites, setObjects]);

  const displayed = filter === 'all' ? sites : sites.filter((s) => s.type === filter);

  return (
    <div className="container py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-bold text-murid-dark">{t('sites.title')}</h1>
        <p className="mt-2 text-sm text-zinc-600">{t('sites.subtitle')}</p>
      </header>

      {/* Filter tabs */}
      <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === f.key
                ? 'bg-murid-green text-white'
                : 'bg-murid-sand text-zinc-700 hover:bg-murid-green/10'
            }`}
          >
            {t(f.i18nKey)}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((site, i) => (
          <motion.div
            key={site.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Link to={siteUrl(site.id)} className="group block h-full">
              <Card
                className="flex h-full flex-col"
                image={
                  <img
                    src={site.coverImageUrl}
                    alt={site.name[lang]}
                    className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                }
              >
                <div className="flex h-full flex-col">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-murid-green/10 px-2.5 py-1 text-xs font-medium text-murid-green capitalize">
                    {site.type}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {t('sites.objectCount', { count: site.objectCount })}
                  </span>
                </div>
                <h2 className="font-semibold text-murid-dark transition-colors group-hover:text-murid-green">
                  {site.name[lang]}
                </h2>
                <p className="mt-2 flex-1 text-sm text-zinc-600 line-clamp-4">
                  {site.shortDescription[lang]}
                </p>
                <div className="mt-4 flex items-center gap-1 text-xs text-zinc-400">
                  <MapPin size={12} /> {site.location.city}, {site.location.country}
                </div>
                <div className="mt-4 text-sm font-semibold text-murid-green">
                  {t('sites.explore')} →
                </div>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
