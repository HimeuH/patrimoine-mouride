# Ndaw - MCN (Musée des Civilisations Noires) PWA

Ndaw is a production‑ready Progressive Web App that enhances the museum experience with QR code scanning, trilingual content (FR/EN/WO), and audio guides. Built for Dakar Slush'D 2025 – MCN Digital Experience.

## Features
- QR code scanning to access artwork info
- Trilingual interface: French, English, Wolof
- Audio guides with speed/volume controls
- Gallery with search and responsive grid
- Offline‑first PWA (installable, caching strategies)
- Accessible UI (keyboard, ARIA, focus styles)
- Lightweight animations (framer‑motion)

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS 3.4
- Zustand (state management)
- React Router v6
- vite‑plugin‑pwa (Workbox)
- html5‑qrcode (scanner) – optional fallback
- howler.js or native Audio fallback
- react‑i18next

## Getting Started

Prerequisites: Node.js ≥ 18, pnpm ≥ 9

```bash
pnpm install
pnpm dev
```

Build and preview:
```bash
pnpm build
pnpm preview
```

## Project Structure
See folders under `src/` for components, pages, features, stores, i18n, and data. Artwork data lives in `src/data/artworks.json`.

## PWA
- Manifest: `public/manifest.json`
- Service worker via `vite-plugin-pwa` with runtime caching for images/audio
- Offline fallback: `public/offline.html`

## Styling
- Tailwind with custom African‑inspired palette in `tailwind.config.js`
- Global styles: `src/index.css`

## Accessibility
- Semantic structure, focus styles, keyboard support
- i18n strings for labels, aria attributes

## Replace Icons
The icon files in `public/icons` are placeholders. Replace with real 192×192 and 512×512 PNGs before production.

## License
MIT
