# Ndaw MCN MVP – Daily To-Do

> **Goal:** Complete the full hackathon MVP scope today, based on the master instructions and command sequence.

## Phase 1 – Project Setup
- [x] Initialize Vite React TS project with strict TypeScript
- [x] Install baseline dependencies (React, Vite, Tailwind, Zustand, Router, i18n, PWA)
- [x] Configure Tailwind custom palette + typography plugin
- [x] Configure Vite PWA plugin with runtime caching + offline fallback
- [x] Create initial folder structure, ESLint, Prettier, `.gitignore`

## Phase 2 – Core Types & Constants
- [x] Define Artwork domain types and enums (`src/types`)
- [x] Create application constants and routes (`src/constants`)

## Phase 3 – State Management
- [x] Implement `useAppStore` (language, theme, connectivity)
- [x] Implement `useArtworkStore` with filters, derived selectors

## Phase 4 – Data Layer
- [x] Seed `artworks.json` with 20 records + translations
- [ ] Expand descriptions to 3–4 paragraphs + richer cultural context per brief
- [ ] Replace SVG placeholders with optimized image assets (WebP + thumbnails)
- [ ] Provide audio file stubs/paths per language aligned with real assets strategy

## Phase 5 – Internationalization
- [x] Configure react-i18next (fr/en/wo) with detection + persistence
- [ ] Ensure ≥50 translation keys covering every UI copy block
- [ ] Add translation coverage for new/remaining UI strings (filters, errors, admin, etc.)
- [ ] Validate Wolof copy with native review (todo: schedule)

## Phase 6 – UI Components
- [x] Base Button/Card/Modal/Loader components
- [ ] Enhance Modal with focus trap, aria labelling, body scroll lock per spec
- [ ] Implement Loader skeleton variations (text/image/card) with Tailwind utilities
- [ ] Add shared Icon library (lucide-react) + tokens

## Phase 7 – Feature Modules
- [x] **QR Scanner**: integrate `html5-qrcode` live scanner UX (animations, permission messaging, success/error feedback, vibration)
- [x] **Audio Player**: rebuild using howler.js (buffering, download toggle, offline caching hook)
- [x] **Language Switcher** component with flags + persistence + accessible interactions
- [x] Add accessibility enhancements (manual entry label, screen reader instructions)

## Phase 8 – Pages
- [x] Home hero: add framer-motion animations, stat counters, CTA scroll indicator
- [x] Gallery: add filter modal pour mobile, skeleton/loading states, view mode toggle
- [x] Detail Page: zoom/lightbox, Web Share fallback, QR aperçu enrichi
- [x] Build About/Info page per nav
- [ ] Create NotFound and offline-aware messaging components

## Phase 9 – Routing & App Shell
- [x] BrowserRouter + Layout + animated transitions
- [ ] Add route-level error boundary + suspense fallbacks

## Phase 10 – PWA Optimization
- [x] Workbox runtime caching configured in `vite.config.ts`
- [ ] Generate real maskable icons (192/512) + screenshot assets
- [ ] Add background sync queue for analytics events
- [ ] Implement offline toast indicator & retry UI

## Phase 11 – Hooks & Utilities
- [x] Debounce, media query, localStorage, intersection observer hooks
- [x] Formatter + validator helpers
- [ ] Implement analytics helper wiring to chosen platform (Plausible or Simple Analytics)

## Phase 12 – Styling & Theme
- [x] Global CSS with Tailwind directives, custom utilities
- [ ] Define additional tokens (spacing scale, typography ramp, shadows)
- [ ] Add dark-mode scaffold (CSS vars + toggle stub)

## Phase 13 – Testing
- [ ] Add Vitest + React Testing Library config + sample tests
- [ ] Draft Playwright E2E plan (QR, audio, offline, i18n flows)

## Phase 14 – Performance & Accessibility
- [ ] Implement image lazy-loading component w/ blur-up + srcset
- [ ] Configure route-based code splitting + QR/audio lazy modules
- [ ] Add prefers-reduced-motion handling + focus ring audit
- [ ] Run Lighthouse + address perf/accessibility gaps

## Phase 15 – Documentation & Collateral
- [x] README.md & ARCHITECTURE.md initial drafts
- [x] USER_GUIDE.md & DEPLOYMENT.md outlines
- [x] Rédiger MUSEUM_ADMIN_GUIDE.md
- [x] Create SUBMISSION_CHECKLIST.md (Command 31)
- [x] Author TESTING_CHECKLIST.md + TROUBLESHOOTING.md
- [x] Draft pitch deck content (Command 26) + assemble slides
- [ ] Script demo video (Command 27) & record/edit final cut

## Phase 16 – Deployment & DevOps
- [ ] Produce `.env.example` + doc env vars
- [ ] Set up GitHub repo + CI (lint, type-check, tests, build)
- [ ] Configure Vercel project, preview → production flow
- [ ] Generate sitemap.xml + robots verification

## Phase 17 – Bonus / Stretch
- [ ] Admin panel MVP for content management
- [ ] AR preview prototype (React Three Fiber)
- [ ] Gamification (badges, achievements, leaderboard)
- [ ] Analytics dashboard integration

## Immediate Next Step
- **Focus aujourd’hui :** Finaliser les livrables de pitch (deck + vidéo), compléter les descriptions d’œuvres manquantes et amorcer les tests automatisés avant soumission.
