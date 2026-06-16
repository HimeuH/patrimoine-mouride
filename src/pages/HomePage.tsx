import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, QrCode, Wifi, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui';
import { useHeritageStore } from '@/stores';
import { sites as seedSites, objects as seedObjects } from '@/data';
import { siteUrl, objectUrl, SITES, MAP, ADMIN } from '@/constants/routes';
import type { Language } from '@/types';

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Language;

  const setSites = useHeritageStore((s) => s.setSites);
  const setObjects = useHeritageStore((s) => s.setObjects);
  const sites = useHeritageStore((s) => s.sites);
  const featuredSites = useHeritageStore((s) => s.featuredSites());
  const featuredObjects = useHeritageStore((s) => s.featuredObjects());

  useEffect(() => {
    if (!sites.length) {
      setSites(seedSites as any);
      setObjects(seedObjects as any);
    }
  }, [sites.length, setSites, setObjects]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-murid-green to-murid-dark text-white">
        <motion.div
          className="absolute -top-48 -right-40 h-96 w-96 rounded-full bg-murid-gold/10 blur-3xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1.1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-white/5 blur-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.2 }}
        />
        <div className="relative grid min-h-[65vh] place-items-center">
          <motion.div
            className="container py-16 text-center"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="mb-4 inline-block rounded-full bg-murid-gold/20 px-4 py-1 text-xs font-medium text-murid-gold">
              Touba · Sénégal · Patrimoine Mouride
            </div>
            <h1 className="mb-3 font-display text-4xl font-bold md:text-6xl">
              {t('home.hero.title')}
            </h1>
            <p className="mx-auto max-w-2xl text-lg opacity-90">{t('home.hero.subtitle')}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={SITES}
                className="inline-flex items-center gap-2 rounded-xl bg-murid-gold px-6 py-3 text-base font-semibold text-murid-dark transition-opacity hover:opacity-90"
              >
                {t('home.startExploring')} <ArrowRight size={16} />
              </Link>
              <button
                onClick={() => window.dispatchEvent(new Event('mcn:open-scanner'))}
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/20"
              >
                <QrCode size={16} /> {t('home.ctaScan')}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-murid-sand">
        <div className="container py-8">
          <div className="grid grid-cols-3 divide-x divide-murid-green/20">
            {[
              { value: '3', label: t('home.stats.sites') },
              { value: '16', label: t('home.stats.objects') },
              { value: '3', label: t('home.stats.languages') },
            ].map((stat) => (
              <div key={stat.label} className="py-4 text-center">
                <div className="text-3xl font-bold text-murid-green">{stat.value}</div>
                <div className="mt-1 text-xs text-zinc-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sites */}
      <section className="container py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-murid-dark">{t('home.sites')}</h2>
          <Link to={SITES} className="text-sm text-murid-green hover:underline">
            {t('sites.explore')} →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {featuredSites.map((site, i) => (
            <motion.div
              key={site.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={siteUrl(site.id)} className="group block h-full">
                <Card
                  className="flex h-full flex-col"
                  image={
                    <img
                      src={site.coverImageUrl}
                      alt={site.name[lang]}
                      className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  }
                >
                  <div className="mb-3 flex items-start justify-between">
                    <span className="rounded-full bg-murid-green/10 px-2.5 py-0.5 text-xs font-medium text-murid-green capitalize">
                      {site.type}
                    </span>
                    <span className="text-xs text-zinc-400">{site.objectCount} pts</span>
                  </div>
                  <h3 className="font-semibold text-murid-dark transition-colors group-hover:text-murid-green">
                    {site.name[lang]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-zinc-600 line-clamp-3">
                    {site.shortDescription[lang]}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-xs text-zinc-400">
                    <MapPin size={12} /> {site.location.city}, {site.location.country}
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-murid-light py-12">
        <div className="container">
          <h2 className="mb-6 text-center font-display text-2xl font-semibold text-murid-dark">
            {t('home.features.title')}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <QrCode size={28} />,
                title: t('home.features.qr.title'),
                desc: t('home.features.qr.description'),
              },
              {
                icon: <MapPin size={28} />,
                title: t('home.features.map.title'),
                desc: t('home.features.map.description'),
              },
              {
                icon: <Wifi size={28} />,
                title: t('home.features.offline.title'),
                desc: t('home.features.offline.description'),
              },
            ].map((f) => (
              <Card key={f.title}>
                <div className="text-center">
                  <div className="mb-3 flex justify-center text-murid-green">{f.icon}</div>
                  <div className="font-semibold text-murid-dark">{f.title}</div>
                  <p className="mt-2 text-sm text-zinc-600">{f.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured objects */}
      {featuredObjects.length > 0 && (
        <section className="container py-12">
          <h2 className="mb-6 font-display text-2xl font-semibold text-murid-dark">
            {t('home.featured')}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredObjects.slice(0, 6).map((obj, i) => (
              <motion.div
                key={obj.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link to={objectUrl(obj.id)} className="group block">
                  <Card
                    image={
                      <img
                        src={obj.thumbnailUrl}
                        alt={obj.title[lang]}
                        className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    }
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-full bg-murid-gold/20 px-2.5 py-0.5 text-xs font-medium text-murid-dark capitalize">
                        {t(`object.types.${obj.type}`)}
                      </span>
                      <span className="text-xs text-zinc-400">{obj.qrCode}</span>
                    </div>
                    <div className="font-semibold text-murid-dark transition-colors group-hover:text-murid-green line-clamp-2">
                      {obj.title[lang]}
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-600 line-clamp-2">
                      {obj.shortDescription[lang]}
                    </p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="container pb-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-murid-green to-murid-dark p-10 text-center text-white shadow-xl">
          <motion.h2
            className="font-display text-3xl"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {t('home.finalCta.title')}
          </motion.h2>
          <p className="mx-auto mt-3 max-w-xl text-sm opacity-80">{t('home.finalCta.subtitle')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to={SITES}
              className="rounded-xl bg-murid-gold px-6 py-3 text-sm font-semibold text-murid-dark hover:opacity-90"
            >
              {t('home.finalCta.primary')}
            </Link>
            <Link
              to={MAP}
              className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              {t('home.finalCta.secondary')}
            </Link>
            <Link
              to={ADMIN}
              className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white/70 hover:bg-white/10"
            >
              {t('home.finalCta.admin')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
