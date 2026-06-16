import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { LockKeyhole, LogOut, QrCode } from 'lucide-react';
import { Card } from '@/components/ui';
import { useHeritageStore } from '@/stores';
import { sites as seedSites, objects as seedObjects } from '@/data';
import { siteUrl, objectUrl } from '@/constants/routes';
import type { Language } from '@/types';

const ADMIN_PASSWORD = 'admin';

export default function AdminPage() {
  const { i18n } = useTranslation();
  const lang = i18n.language as Language;
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);

  const setSites = useHeritageStore((s) => s.setSites);
  const setObjects = useHeritageStore((s) => s.setObjects);
  const sites = useHeritageStore((s) => s.sites);
  const objects = useHeritageStore((s) => s.objects);

  useEffect(() => {
    if (!sites.length) {
      setSites(seedSites as any);
      setObjects(seedObjects as any);
    }
  }, [sites.length, setSites, setObjects]);

  const tryLogin = () => {
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!authed) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center py-16">
        <div className="w-full max-w-sm rounded-2xl border p-8 shadow-sm">
          <div className="mb-4 flex justify-center text-murid-green">
            <LockKeyhole size={32} />
          </div>
          <h1 className="mb-1 text-center text-xl font-semibold text-murid-dark">Espace admin</h1>
          <p className="mb-6 text-center text-sm text-zinc-500">Prototype de démonstration</p>
          <input
            type="password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(false); }}
            onKeyDown={(e) => e.key === 'Enter' && tryLogin()}
            placeholder="Mot de passe"
            className="w-full rounded-xl border px-4 py-3 text-sm focus:border-murid-green focus:outline-none"
          />
          {error && <p className="mt-2 text-xs text-red-500">Mot de passe incorrect</p>}
          <button
            onClick={tryLogin}
            className="mt-4 w-full rounded-xl bg-murid-green py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            Connexion
          </button>
          <p className="mt-3 text-center text-xs text-zinc-400">Indice : « admin »</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container space-y-8 py-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-murid-dark">Tableau de bord</h1>
          <p className="text-sm text-zinc-500">Patrimoine Mouride — démo prototype</p>
        </div>
        <button
          onClick={() => setAuthed(false)}
          className="inline-flex items-center gap-1 rounded-xl border px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-50"
        >
          <LogOut size={14} /> Déconnexion
        </button>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Sites', value: sites.length },
          { label: 'Objets', value: objects.length },
          { label: 'Langues', value: 3 },
          { label: 'QR codes', value: objects.length },
        ].map((s) => (
          <Card key={s.label}>
            <div className="text-center">
              <div className="text-3xl font-bold text-murid-green">{s.value}</div>
              <div className="text-xs text-zinc-500">{s.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Sites list */}
      <section>
        <h2 className="mb-4 font-semibold text-murid-dark">Sites ({sites.length})</h2>
        <div className="divide-y rounded-2xl border">
          {sites.map((site) => (
            <div key={site.id} className="flex items-center justify-between p-4">
              <div>
                <div className="font-medium text-murid-dark">{site.name[lang]}</div>
                <div className="text-xs capitalize text-zinc-400">
                  {site.type} · {site.objectCount} objets
                </div>
              </div>
              <Link to={siteUrl(site.id)} className="text-xs text-murid-green hover:underline">
                Voir →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* QR codes demo */}
      <section>
        <h2 className="mb-4 font-semibold text-murid-dark">QR codes de démo</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {objects.slice(0, 9).map((obj) => (
            <Link
              key={obj.id}
              to={objectUrl(obj.id)}
              className="group rounded-xl border bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-2">
                <QrCode size={14} className="text-murid-green" />
                <span className="font-mono text-xs font-bold text-murid-green">{obj.qrCode}</span>
              </div>
              <div className="mt-2 text-sm font-medium text-murid-dark line-clamp-1">
                {obj.title[lang]}
              </div>
              <div className="mt-0.5 text-xs capitalize text-zinc-400">{obj.type}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
