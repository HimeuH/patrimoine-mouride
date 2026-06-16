import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Card } from '@/components/ui';
import { useHeritageStore } from '@/stores';
import { sites as seedSites, objects as seedObjects } from '@/data';
import { objectUrl, SITES } from '@/constants/routes';
import type { Language } from '@/types';

export default function SiteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Language;

  const setSites = useHeritageStore((s) => s.setSites);
  const setObjects = useHeritageStore((s) => s.setObjects);
  const sites = useHeritageStore((s) => s.sites);
  const siteById = useHeritageStore((s) => s.siteById);
  const objectsBySite = useHeritageStore((s) => s.objectsBySite);

  useEffect(() => {
    if (!sites.length) {
      setSites(seedSites as any);
      setObjects(seedObjects as any);
    }
  }, [sites.length, setSites, setObjects]);

  const site = siteById(id!);
  const siteObjects = objectsBySite(id!);

  if (!site) {
    return (
      <div className="container py-16 text-center text-zinc-500">{t('common.loading')}</div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="relative overflow-hidden text-white">
        <img
          src={site.coverImageUrl}
          alt={site.name[lang]}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-murid-dark/85 to-murid-green/75" />
        <div className="relative container pb-12 pt-6">
          <Link
            to={SITES}
            className="mb-6 inline-flex items-center gap-1 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft size={14} /> {t('common.back')}
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="rounded-full bg-murid-gold/20 px-3 py-1 text-xs font-medium text-murid-gold capitalize">
              {site.type}
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{site.name[lang]}</h1>
            <div className="mt-2 flex items-center gap-1 text-sm text-white/70">
              <MapPin size={14} /> {site.location.city}, {site.location.country}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container space-y-10 py-10">
        {/* Description */}
        <section>
          <p className="font-medium leading-relaxed text-zinc-700">{site.shortDescription[lang]}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600">{site.fullDescription[lang]}</p>
        </section>

        {/* Objects grid */}
        <section>
          <h2 className="mb-6 font-display text-xl font-semibold text-murid-dark">
            {t('sites.objectCount', { count: siteObjects.length })}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteObjects.map((obj, i) => (
              <motion.div
                key={obj.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link to={objectUrl(obj.id)} className="group block h-full">
                  <Card
                    className="flex h-full flex-col"
                    image={
                      <img
                        src={obj.thumbnailUrl}
                        alt={obj.title[lang]}
                        className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    }
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-full bg-murid-gold/20 px-2 py-0.5 text-xs font-medium text-murid-dark capitalize">
                        {t(`object.types.${obj.type}`)}
                      </span>
                      <span className="text-xs text-zinc-400">{obj.qrCode}</span>
                    </div>
                    <div className="font-semibold text-murid-dark transition-colors group-hover:text-murid-green line-clamp-2">
                      {obj.title[lang]}
                    </div>
                    <p className="mt-2 flex-1 text-sm text-zinc-600 line-clamp-3">
                      {obj.shortDescription[lang]}
                    </p>
                    {obj.featured && (
                      <div className="mt-3 inline-block rounded-full bg-murid-green/10 px-2 py-0.5 text-xs text-murid-green">
                        ★ {t('home.featured')}
                      </div>
                    )}
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
