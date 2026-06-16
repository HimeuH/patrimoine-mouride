import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, QrCode } from 'lucide-react';
import { Card } from '@/components/ui';
import TTSPlayer from '@/components/TTSPlayer';
import { useHeritageStore } from '@/stores';
import { sites as seedSites, objects as seedObjects } from '@/data';
import { siteUrl, objectUrl } from '@/constants/routes';
import type { Language } from '@/types';

export default function ObjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Language;

  const setSites = useHeritageStore((s) => s.setSites);
  const setObjects = useHeritageStore((s) => s.setObjects);
  const sites = useHeritageStore((s) => s.sites);
  const objectById = useHeritageStore((s) => s.objectById);
  const siteById = useHeritageStore((s) => s.siteById);

  useEffect(() => {
    if (!sites.length) {
      setSites(seedSites as any);
      setObjects(seedObjects as any);
    }
  }, [sites.length, setSites, setObjects]);

  const obj = objectById(id!);
  const site = obj ? siteById(obj.siteId) : undefined;
  const relatedObjects = obj
    ? obj.relatedObjects.map((rid) => objectById(rid)).filter(Boolean)
    : [];

  if (!obj) {
    return (
      <div className="container py-16 text-center text-zinc-500">{t('common.loading')}</div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-murid-dark to-murid-green text-white">
        <div className="container pb-10 pt-6">
          {site && (
            <Link
              to={siteUrl(site.id)}
              className="mb-4 inline-flex items-center gap-1 text-sm text-white/70 hover:text-white"
            >
              <ArrowLeft size={14} /> {site.name[lang]}
            </Link>
          )}
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-murid-gold/20 px-3 py-1 text-xs font-medium text-murid-gold capitalize">
                {t(`object.types.${obj.type}`)}
              </span>
              <span className="flex items-center gap-1 text-xs text-white/50">
                <QrCode size={12} /> {obj.qrCode}
              </span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold md:text-3xl">{obj.title[lang]}</h1>
          </motion.div>
        </div>
      </div>

      <div className="container space-y-8 py-8">
        {/* Audio guide — TTS until real audio files are recorded */}
        <section className="rounded-2xl border border-murid-green/20 bg-murid-light p-5">
          <div className="mb-3 text-sm font-semibold text-murid-dark">{t('object.playAudio')}</div>
          <TTSPlayer
            text={`${obj.shortDescription[lang]}. ${obj.fullDescription[lang]}. ${obj.historicalContext[lang]}`}
            variant="full"
          />
        </section>

        {/* Description */}
        <section>
          <h2 className="mb-3 font-semibold text-murid-dark">{t('object.description')}</h2>
          <p className="font-medium leading-relaxed text-zinc-700">{obj.shortDescription[lang]}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600">{obj.fullDescription[lang]}</p>
        </section>

        {/* Historical context */}
        <section className="rounded-2xl bg-murid-sand p-6">
          <h2 className="mb-3 font-semibold text-murid-dark">{t('object.historicalContext')}</h2>
          <p className="text-sm leading-relaxed text-zinc-700">{obj.historicalContext[lang]}</p>
        </section>

        {/* Tags */}
        {obj.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {obj.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* AR stub */}
        <section className="rounded-2xl border border-dashed border-murid-gold/40 bg-murid-gold/5 p-6 text-center">
          <div className="mb-2 text-2xl">🏛️</div>
          <div className="font-semibold text-murid-dark">{t('object.ar')}</div>
          <p className="mt-1 text-xs text-zinc-500">{t('ar.note')}</p>
        </section>

        {/* Related objects */}
        {relatedObjects.length > 0 && (
          <section>
            <h2 className="mb-4 font-semibold text-murid-dark">{t('object.related')}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedObjects.map(
                (rel) =>
                  rel && (
                    <Link key={rel.id} to={objectUrl(rel.id)} className="group block">
                      <Card>
                        <span className="text-xs capitalize text-zinc-400">
                          {t(`object.types.${rel.type}`)}
                        </span>
                        <div className="mt-1 font-semibold text-murid-dark transition-colors group-hover:text-murid-green line-clamp-2">
                          {rel.title[lang]}
                        </div>
                        <p className="mt-1 text-sm text-zinc-600 line-clamp-2">
                          {rel.shortDescription[lang]}
                        </p>
                      </Card>
                    </Link>
                  ),
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
