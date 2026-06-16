# Muridiyya Heritage PWA — Prototype

## Project

A PWA platform to **digitalize visits to Muridiyya cultural and religious sites** — both physical (on-site QR scan) and online (virtual browse).

The prototype focuses on three flagship sites:

| Site | Type | Location | Notes |
|------|------|----------|-------|
| Grande Mosquée de Touba | Mosquée | Touba | Inaugurée 1963, architecte M.G.S. Gueye, style mauresque+soudanais, 5 minarets |
| Musée Fathul Fatah (Keur Xassida yi) | Musée | Touba | Inauguré août 2025, manuscrits et objets de Serigne Touba |
| Daara Kaamil | Bibliothèque / Daara | Touba (entre la mosquée et le cimetière) | Fondé 1977, Qasidas de CAB, 4 salles autour du mausolée du 3e Khalife |

**Context**: Prototype for Groupe 3 "Digitalisation" of the scientific workshop
"La mosquée en islam — L'exemple de la Muridiyya" (16 Juin 2026, UCAK Touba)

**Organizers**: Musée islamique Al Khadimi · Maison du Patrimoine CAB · UCAK

## Two Visit Modes

- **Physical**: visitor on-site → scans QR code on a spot/object → gets rich multilingual content
- **Online**: remote visitor → browses map or gallery → same content virtually

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (custom theme: `murid-*` tokens)
- Zustand (state management)
- react-i18next (FR / EN / WO)
- vite-plugin-pwa (offline support, installable)
- Framer Motion (animations)
- pnpm (always pnpm, never npm/yarn)

## Architecture Laws

- `src/types/heritage.ts` — core domain types: `HeritageSite` + `HeritageObject`
- `src/data/sites.json` — mock site definitions (3 sites)
- `src/data/objects.json` — mock objects per site
- `src/stores/useHeritageStore.ts` — Zustand store
- `src/constants/sites.ts` — site IDs and static metadata
- Never touch `node_modules/`, `.pnpm-store/`, `dist/`
- All user-facing text goes through i18n (`src/i18n/locales/*.json`)

## Domain Model

```ts
interface HeritageSite {
  id: string                    // e.g. 'grande-mosquee-touba'
  name: TranslatedText
  type: 'mosquée' | 'musée' | 'bibliothèque' | 'daara' | 'mausolée'
  shortDescription: TranslatedText
  fullDescription: TranslatedText
  location: { city: string; country: string; lat: number; lng: number }
  coverImageUrl: string
  featured: boolean
}

interface HeritageObject {
  id: string                    // e.g. 'gmt-minaret-lamp-fall'
  siteId: string                // parent site
  qrCode: string
  type: 'lieu' | 'objet' | 'mausolée' | 'manuscrit' | 'architecture' | 'espace'
  title: TranslatedText
  shortDescription: TranslatedText
  fullDescription: TranslatedText
  historicalContext: TranslatedText
  imageUrl: string
  thumbnailUrl: string
  audioUrl: TranslatedAudio
  location?: { lat: number; lng: number }  // for map pin
  relatedObjects: string[]
  tags: string[]
  featured: boolean
  displayOrder: number
}
```

## Grande Mosquée de Touba — Demo Objects (8)

| ID | Label |
|----|-------|
| `gmt-vue-ensemble` | Vue d'ensemble |
| `gmt-minaret-lamp-fall` | Minaret Lamp Fall (86.80m) |
| `gmt-minarets-angles` | Les 4 minarets d'angle (66m) |
| `gmt-mausolee-cab` | Mausolée de Cheikh Ahmadou Bamba |
| `gmt-mausolee-fallou` | Mausolée de Serigne Fallou Mbacké |
| `gmt-interieur` | Intérieur (marbre bleu, albâtre) |
| `gmt-cour` | Cour principale |
| `gmt-esplanade` | Esplanade |

## Keur Xassida yi — Demo Objects (4)

| ID | Label |
|----|-------|
| `kxy-manuscrits` | Manuscrits originaux des Xassaids |
| `kxy-premiers-ecrits` | Premiers écrits de Serigne Touba |
| `kxy-objets-quotidien` | Objets de la vie quotidienne |
| `kxy-vue-ensemble` | Vue d'ensemble du musée |

## Daara Kaamil — Demo Objects (4)

| ID | Label |
|----|-------|
| `dk-bibliotheque` | La bibliothèque (Qasidas de CAB) |
| `dk-salle-manuscrits` | Salle des manuscrits |
| `dk-mausolee-3e-khalife` | Mausolée du 3e Khalife |
| `dk-vue-ensemble` | Vue d'ensemble |

## Color Palette (Tailwind tokens)

- `murid-green` : `#1a5c38` (vert islamique / Muridiyya)
- `murid-gold` : `#c9a84c` (or de Touba)
- `murid-sand` : `#f5efe0` (pierre saharienne)
- `murid-dark` : `#0f2218`
- `murid-light` : `#faf7f0`

## Pages

| Route | Page | Notes |
|-------|------|-------|
| `/` | HomePage | Hero + 3 sites + featured objects |
| `/sites` | SitesPage | Liste des 3 sites |
| `/site/:id` | SiteDetailPage | Présentation site + ses objets |
| `/object/:id` | ObjectDetailPage | Détail objet: audio, AR, contexte |
| `/map` | MapPage | Carte interactive des sites mourides |
| `/scan` | ScanPage | QR scanner (on-site mode) |
| `/about` | AboutPage | À propos de la plateforme |
| `/admin` | AdminPage | Demo admin (créer site/objet) |

## Features Kept from Old MCN Version

- QR Scanner (`src/features/qr-scanner/`)
- Audio Player / TTS (`src/features/audio-player/`, `src/components/TTSPlayer.tsx`)
- AR Preview (`src/features/ar-preview/`) — stub for architecture visualization
- PWA offline (`vite-plugin-pwa`)
- Language switcher (FR/EN/WO)

## Dev Commands

```bash
pnpm dev       # dev server
pnpm build     # production build
pnpm preview   # preview build
```
