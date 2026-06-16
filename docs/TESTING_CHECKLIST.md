# Testing Checklist – Ndaw MCN

## Fonctionnel
- [ ] Accueil → CTA Scanner ouvre la caméra
- [ ] Galerie → recherche temps réel, filtres desktop & mobile
- [ ] Galerie → bascule grille/liste fonctionne
- [ ] Détail → audio FR/EN/WO
- [ ] Détail → partage / QR code / zoom image
- [ ] Mode hors ligne simulé (Chrome DevTools)

## Accessibilité
- [ ] Navigation clavier complète
- [ ] Focus visible sur tous les éléments interactifs
- [ ] Attributs ARIA (langue, bouton scanner, modales)
- [ ] Tests lecteur d’écran (VoiceOver / NVDA)

## Performance
- [ ] Lighthouse >90 (Performance, Accessibilité, Best Practices, SEO)
- [ ] Bundles contrôlés (`pnpm build --stats`)
- [ ] Lazy loading galeries et images (IntersectionObserver)
- [ ] Audio : lecture/déchargement propre, pas de fuite mémoire

## Compatibilité
- [ ] Chrome, Safari, Firefox, Edge (dernier + précédente version)
- [ ] iOS Safari (iPhone 12/13), Android Chrome (Galaxy S21), iPadOS
- [ ] Desktop (1440px / 1920px) + mobile (375px / 414px)

## Tests automatisés (à implémenter)
- [ ] Vitest + RTL : composants UI majeurs, hooks utilitaires
- [ ] Playwright : parcours scanner → détail → audio
- [ ] Tests PWA (workbox) via `workbox test`/integration CI
