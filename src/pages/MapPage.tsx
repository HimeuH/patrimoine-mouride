import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useHeritageStore } from '@/stores';
import { sites as seedSites, objects as seedObjects } from '@/data';
import { siteUrl } from '@/constants/routes';
import type { Language, SiteType } from '@/types';

type Filter = 'all' | SiteType;

const TOUBA_CENTER: [number, number] = [14.8694, -15.8833];

const TYPE_COLOR: Record<string, string> = {
  mosquée: '#1a5c38',
  musée: '#c9a84c',
  bibliothèque: '#0f2218',
  daara: '#0f2218',
};

function makePinIcon(type: string) {
  const color = TYPE_COLOR[type] ?? '#1a5c38';
  return L.divIcon({
    html: `
      <div style="
        width:18px;height:18px;border-radius:50%;
        background:${color};border:3px solid white;
        box-shadow:0 2px 6px rgba(0,0,0,.45);
      "></div>`,
    className: '',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -12],
  });
}

const FILTERS: Array<{ key: Filter; i18nKey: string }> = [
  { key: 'all',          i18nKey: 'map.filter.all' },
  { key: 'mosquée',      i18nKey: 'map.filter.mosquée' },
  { key: 'musée',        i18nKey: 'map.filter.musée' },
  { key: 'bibliothèque', i18nKey: 'map.filter.bibliothèque' },
];

export default function MapPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Language;
  const [filter, setFilter] = useState<Filter>('all');

  const setSites  = useHeritageStore((s) => s.setSites);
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
    <div className="container py-8">
      <header className="mb-6">
        <h1 className="font-display text-2xl font-bold text-murid-dark">{t('map.title')}</h1>
        <p className="mt-1 text-sm text-zinc-600">{t('map.subtitle')}</p>
      </header>

      {/* Filter tabs */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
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

      {/* Leaflet map */}
      <div className="overflow-hidden rounded-3xl border border-zinc-200 shadow-md" style={{ height: 420 }}>
        <MapContainer
          center={TOUBA_CENTER}
          zoom={15}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'
          />
          {displayed.map((site) => {
            const { lat, lng } = site.location.coordinates;
            return (
              <Marker
                key={site.id}
                position={[lat, lng]}
                icon={makePinIcon(site.type)}
              >
                <Popup minWidth={200}>
                  <div style={{ fontFamily: 'inherit' }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: 'capitalize',
                        color: TYPE_COLOR[site.type] ?? '#1a5c38',
                      }}
                    >
                      {site.type}
                    </span>
                    <div style={{ fontWeight: 700, marginTop: 4, color: '#0f2218', fontSize: 14 }}>
                      {site.name[lang]}
                    </div>
                    <p style={{ fontSize: 12, color: '#52525b', marginTop: 4, lineHeight: 1.45 }}>
                      {site.shortDescription[lang]}
                    </p>
                    <Link
                      to={siteUrl(site.id)}
                      style={{
                        display: 'inline-block',
                        marginTop: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        color: '#1a5c38',
                        textDecoration: 'none',
                      }}
                    >
                      {t('map.viewSite')} →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* Site cards below map */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {displayed.map((site) => (
          <Link
            key={site.id}
            to={siteUrl(site.id)}
            className="group rounded-2xl border bg-white p-4 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium capitalize text-murid-green">{site.type}</span>
              <span className="text-xs text-zinc-400">{site.objectCount} pts</span>
            </div>
            <div className="mt-1 font-semibold text-murid-dark transition-colors group-hover:text-murid-green">
              {site.name[lang]}
            </div>
            <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{site.shortDescription[lang]}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
