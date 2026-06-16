# Rebuild Plan — Muridiyya Heritage PWA Prototype

**Vision**: Plateforme de digitalisation des visites de sites culturels mourides
(physique via QR + virtuel via carte/galerie)

**Prototype scope**: 3 sites — Grande Mosquée de Touba · Musée Fathul Fatah (Keur Xassida yi) · Daara Kaamil

---

## Phase 1 — Branding & Theme

- [ ] **1.1** Update Tailwind color tokens: `mcn-*` → `murid-green/gold/sand/dark/light` in `tailwind.config.ts`
- [ ] **1.2** Update `index.html`: title, meta description, theme-color
- [ ] **1.3** Update `vite.config.ts` PWA manifest: name "Muridiyya Heritage", short_name, description, theme/background colors
- [ ] **1.4** Update `src/index.css`: replace MCN gradient refs with murid palette
- [ ] **1.5** Update `src/components/layout/Header.tsx`: new name + branding
- [ ] **1.6** Update `src/components/layout/BottomNav.tsx`: new nav items (Accueil / Sites / Carte / Scanner)

---

## Phase 2 — Domain Model

- [ ] **2.1** Create `src/types/heritage.ts`
  - `TranslatedText` (FR/EN/WO), `TranslatedAudio`
  - `HeritageSite` interface
  - `HeritageObject` interface (with `siteId`, `type`, `location?`, `displayOrder`)
  - `SiteType`, `ObjectType` enums
  - Keep `Language`, `AudioPlayerState`, `SearchFilters` (reuse)
- [ ] **2.2** Create `src/constants/sites.ts` — site IDs, types, coordinates (Touba: 14.8667°N, 15.8833°W)
- [ ] **2.3** Update `src/types/index.ts` — export from `heritage.ts`
- [ ] **2.4** Update `src/constants/routes.ts` — new routes: `/sites`, `/site/:id`, `/object/:id`, `/map`

---

## Phase 3 — Mock Data

- [ ] **3.1** Create `src/data/sites.json` (3 sites with full FR/EN/WO content):
  - `grande-mosquee-touba` — inaugurée 1963, style mauresque+soudanais, lat/lng Touba
  - `musee-fathul-fatah` — Keur Xassida yi, inauguré août 2025, manuscrits CAB
  - `daara-kaamil` — fondé 1977, bibliothèque Qasidas, 4 salles

- [ ] **3.2** Create `src/data/objects.json` (16 objects total):
  - Grande Mosquée (8): vue-ensemble, minaret-lamp-fall, minarets-angles, mausolee-cab, mausolee-fallou, interieur, cour, esplanade
  - Keur Xassida yi (4): manuscrits, premiers-ecrits, objets-quotidien, vue-ensemble
  - Daara Kaamil (4): bibliotheque, salle-manuscrits, mausolee-3e-khalife, vue-ensemble

- [ ] **3.3** Update `src/data/index.ts` — export `sites`, `objects`
- [ ] **3.4** Add placeholder SVGs in `public/images/sites/` and `public/images/objects/`

---

## Phase 4 — State Management

- [ ] **4.1** Create `src/stores/useHeritageStore.ts`
  - State: `sites: HeritageSite[]`, `objects: HeritageObject[]`
  - Selectors: `featuredSites()`, `objectsBySite(siteId)`, `objectById(id)`, `siteById(id)`
  - Actions: `setSites`, `setObjects`
- [ ] **4.2** Update `src/stores/index.ts`
- [ ] **4.3** Archive `useArtworkStore.ts` (keep file, remove exports)

---

## Phase 5 — i18n Strings

- [ ] **5.1** Rewrite `src/i18n/locales/fr.json`
  - `app.*`: "Patrimoine Mouride — Visites Digitales"
  - `home.*`: hero, 3 sites preview, features (QR, audio, carte)
  - `sites.*`: liste des sites, types
  - `object.*`: labels champs (période, type, site, contexte historique)
  - `map.*`: carte interactive labels
  - `nav.*`: Accueil, Sites, Carte, Scanner, À propos
  - `about.*`: présentation plateforme + workshop context
- [ ] **5.2** Rewrite `src/i18n/locales/en.json`
- [ ] **5.3** Rewrite `src/i18n/locales/wo.json`

---

## Phase 6 — Pages

- [ ] **6.1** Rewrite `src/pages/HomePage.tsx`
  - Hero: "Découvrez le patrimoine de la Muridiyya"
  - 3 site cards (clickable → site detail)
  - Feature highlights: visite physique (QR) + visite virtuelle (carte)
  - 3-4 featured objects

- [ ] **6.2** Create `src/pages/SitesPage.tsx`
  - Grid of 3 sites with cover image, type badge, object count
  - Filter by type (mosquée / musée / bibliothèque)

- [ ] **6.3** Create `src/pages/SiteDetailPage.tsx`
  - Site header: name, type, description, location
  - Grid of objects in this site
  - "Visiter en ligne" / "Préparer ma visite" CTAs

- [ ] **6.4** Create `src/pages/ObjectDetailPage.tsx` (replaces ArtworkDetailPage)
  - Object header: name, type badge, site breadcrumb
  - Image + description + historical context tabs
  - Audio guide player
  - AR Preview button
  - Related objects (same site)
  - QR code display (for printing/sharing)

- [ ] **6.5** Create `src/pages/MapPage.tsx`
  - Interactive map (Leaflet or simple SVG map of Touba)
  - Pins for each site + objects with coordinates
  - Click pin → object/site preview card
  - Filter by site

- [ ] **6.6** Update `src/pages/AboutPage.tsx`
  - About the digitalization project
  - The 3 sites
  - Workshop context (Groupe 3 Digitalisation)
  - Organizers

- [ ] **6.7** Update `src/pages/ScanPage.tsx` — text only, logic unchanged
- [ ] **6.8** Update `src/pages/AdminPage.tsx` — demo form to "create" a site object
- [ ] **6.9** Update `src/pages/index.ts` — export all new pages

---

## Phase 7 — Routing

- [ ] **7.1** Rewrite `src/App.tsx`
  - `/` → HomePage
  - `/sites` → SitesPage
  - `/site/:id` → SiteDetailPage
  - `/object/:id` → ObjectDetailPage
  - `/map` → MapPage
  - `/scan` → ScanPage
  - `/about` → AboutPage
  - `/admin` → AdminPage
  - `*` → NotFoundPage

---

## Phase 8 — Features Adaptation

- [ ] **8.1** QR Scanner — update event name `mcn:open-scanner` → `murid:open-scanner`, update UI strings
- [ ] **8.2** Audio Player — verify i18n strings match new locale keys
- [ ] **8.3** TTS Player — no change needed
- [ ] **8.4** AR Preview — update placeholder text for architectural context
- [ ] **8.5** PWA AddToHomePrompt — update app name

---

## Phase 9 — Map Feature (Leaflet)

- [ ] **9.1** Add `leaflet` + `react-leaflet` dependency (`pnpm add leaflet react-leaflet`)
- [ ] **9.2** Create `src/features/map/SiteMap.tsx` — map component with site/object pins
- [ ] **9.3** Add Touba coordinates: `14.8667°N, 15.8833°W` as map center
- [ ] **9.4** Custom pin icons per site type (mosquée / musée / bibliothèque)

---

## Phase 10 — Polish & Cleanup

- [ ] **10.1** Remove all MCN-specific references in JSX, CSS class names, event names
- [ ] **10.2** Update `src/constants/config.ts` — APP_NAME, etc.
- [ ] **10.3** Visual QA: murid palette correct on all pages
- [ ] **10.4** Offline QA: PWA manifest and service worker functional

---

## Prototype Scope Limits (intentional)

- No real audio files (placeholder URLs)
- No real images (SVG placeholders)
- No backend (all static JSON)
- Map: simplified (Leaflet with placeholder tiles or static SVG)
- AR: existing WebXR stub, not real AR of mosques
- Admin: static demo form, no real persistence

---

## Execution Order

```
Phase 1 (theme)
  → Phase 2 (types) + Phase 3 (data) + Phase 4 (store) [parallel]
    → Phase 5 (i18n) + Phase 6 (pages) [parallel, depend on 2+3]
      → Phase 7 (routing)
        → Phase 8 (features) + Phase 9 (map) [parallel]
          → Phase 10 (cleanup)
```
