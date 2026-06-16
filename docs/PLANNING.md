# MCN Hackathon – Project Brief (Embedded)

This document mirrors the hackathon brief and the master command provided in your IDE prompt. It is included here so the project remains self‑contained. For the full, unabridged version, refer to the original prompt in your IDE.

## Master Command (Summary)
- Build a production‑ready PWA: React + Vite + TypeScript
- Tailwind CSS; Zustand; React Router v6
- QR scanning (html5‑qrcode), audio (howler or fallback)
- i18n (react‑i18next): FR / EN / WO
- PWA via vite‑plugin‑pwa; deploy to Vercel

## Structure
- `src/components` (ui, layout)
- `src/features` (qr‑scanner, audio‑player, language‑switcher)
- `src/pages` (Home, Gallery, ArtworkDetail, Scan)
- `src/stores` (Zustand)
- `src/i18n` (config + fr/en/wo)
- `src/data` (artworks.json)

## Key Requirements (Abbreviated)
- Offline‑first; installable PWA; accessible design
- Gallery search/filter; QR flow; audio guides
- 3 languages; shared links; mobile‑first

## Notes
- Icons in `public/icons` are placeholders; replace before production.
- The full JSON brief has been summarized to keep repo size manageable.

