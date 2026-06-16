# Architecture Overview

## System
- Frontend SPA: React + Vite + TypeScript
- PWA: `vite-plugin-pwa` + Workbox runtime caching
- State management: Zustand stores (`useAppStore`, `useArtworkStore`)
- i18n: react‑i18next (FR/EN/WO) with localStorage language persistence

## Components
- UI: Button, Card, Modal, Loader
- Layout: Header (sticky), BottomNav (mobile), Layout wrapper
- Features: QRScanner (modal + hook), AudioPlayer (hook + UI), LanguageSwitcher
- Pages: Home, Gallery, Artwork Detail, Scan

## Data Flow
- `src/data/artworks.json` loaded into `useArtworkStore`
- Gallery computes filtered results from store
- Detail page selects artwork by route param

## Routing
- `/` → Home
- `/gallery` → Gallery
- `/scan` → QR Scanner modal page
- `/artwork/:id` → Detail

## PWA Strategy
- Precache app shell
- Runtime cache policies:
  - Images: CacheFirst
  - Audio: CacheFirst
  - Static resources: StaleWhileRevalidate
  - API: NetworkFirst
- Offline fallback to `/offline.html`

## Performance
- Route transitions via framer‑motion (lightweight)
- Manual vendor chunking in Vite config
- Lazy library import for QR scanner

## Security
- No secrets in repo
- Limited localStorage usage (language preference)

## Future Enhancements
- Analytics provider integration (privacy‑friendly)
- Admin tools, AR preview, gamification
- Vitest + RTL test suite

