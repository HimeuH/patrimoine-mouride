# Deployment Guide – Ndaw MCN

## Prérequis
- Compte Vercel avec accès au dépôt GitHub.
- Node.js ≥ 18 et pnpm ≥ 9.
- Variables d’environnement (éventuelles) prêtes :
  - `VITE_ANALYTICS_ID`
  - `VITE_SENTRY_DSN`
  - `VITE_APP_VERSION`

## Étapes locales
1. `pnpm install`
2. `pnpm build`
3. `pnpm preview` et vérifier les principales vues (Accueil, Galerie, Détail, Scanner).
4. Générer / vérifier `public/manifest.json`, `public/robots.txt`, et icônes.

## Pipeline CI/CD recommandé
1. Install → `pnpm install`
2. Lint → `pnpm lint`
3. Type-check → `pnpm exec tsc --noEmit`
4. Tests → `pnpm test` (à compléter avec Vitest/Playwright)
5. Build → `pnpm build`
6. Upload artefacts → `dist/`
7. Déploiement Vercel Preview → validation QA
8. Promotion vers Production (merge sur `main`)

## Configuration Vercel
- Framework : Vite
- Commande d’installation : `pnpm install`
- Build : `pnpm build`
- Dossier de sortie : `dist`
- Activer les previews automatiques sur chaque PR.

## Post-déploiement
- Tester l’URL live sur mobile + desktop.
- Vérifier la PWA : installation, fonctionnement hors ligne, manifeste.
- Lancer Lighthouse (Performance, Accessibilité, Best Practices, SEO).
- Vérifier les logs Vercel et l’observabilité (Sentry/Analytics si configurés).
