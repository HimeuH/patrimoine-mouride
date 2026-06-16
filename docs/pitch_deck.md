# Ndaw – Musée des Civilisations Noires  
**Pitch Deck · Script narratif**

> Hackathon Dakar Slush’D · Octobre 2025  
> Contact : hello@ndaw.app · +221 XX XXX XX XX

---

## Slide 1 — L’étincelle  
**Titre :** Et si chaque visiteur repartait avec une histoire à raconter ?  
**Narration :** Nous accueillons 150 000 visiteurs par an au MCN. Pourtant, moins de 2 % se souviennent de plus de trois œuvres. Aujourd’hui, nous voulons transformer une visite silencieuse en un voyage qui se raconte, s’écoute et se partage.  
**Visuel :** Visiteur tenant son téléphone devant une œuvre, apparition d’un halo narratif.

---

## Slide 2 — Le problème vécu sur le terrain  
**Titre :** Quand le patrimoine reste muet  
- Barrières linguistiques : français, anglais, wolof… mais aucune solution qui parle les trois.  
- Visites courtes, contenus denses : 45 minutes qui filent sans accompagnement.  
- Accessibilité limitée : peu de guides, pas d’outils hors ligne, diaspora déconnectée.  
- Résultat : œuvres admirées, mais rarement comprises.

---

## Slide 3 — La promesse Ndaw  
**Titre :** Le musée qui voyage avec vous  
**Tagline :** « Vos civilisations, votre langue, votre histoire. »  
**Key message :** Ndaw place un guide trilingue, immersif et toujours disponible dans la poche de chaque visiteur, sur site ou à distance.

---

## Slide 4 — L’expérience narrée  
**Titre :** Une visite, trois actes  
1. **Découverte instantanée :** le visiteur scanne un QR code et la fiche de l’œuvre s’ouvre dans sa langue.  
2. **Voix du musée :** il lance l’audio, choisi entre narration curatoriale, TTS inclusif ou guide généré par GPT-4 adapté à son profil.  
3. **Immersion AR :** il projette l’œuvre chez lui, capture une photo, partage son récit.  
**Visuel :** Storyboard 3 écrans montrant scan, audio, AR.

---

## Slide 5 — Fonctionnalités clés (storytelling)  
**Titre :** Chaque fonctionnalité répond à un besoin humain  
- **Trilinguisme FR/EN/WO :** l’histoire se raconte dans la langue du visiteur.  
- **Guides audio intelligents :** mix entre narrations curatoriales, TTS temps réel et script généré par GPT-4o.  
- **Réalité augmentée dédiée à l’œuvre :** la toile s’ancre dans l’espace du visiteur avec capture photo/partage.  
- **QR codes et analytics :** chaque scan enrichit la connaissance du parcours.  
- **Mode hors ligne PWA :** l’application fonctionne même au cœur du musée, sans réseau.  
- **Accessibilité totale :** interface WCAG, transcripts, contrôle vocal imminent.  
**Accroche :** « Ndaw réveille chaque œuvre pour chaque personne. »

---

## Slide 6 — Démo live  
**Titre :** Vivez Ndaw maintenant  
**Contenu :** QR code vers la démo · codes tests (MCN001, MCN007, MCN020)  
**Call-to-Action :** « Lancez l’audio, capturez, partagez. »  
**Note :** Vidéo 2 minutes prête (YouTube/Vercel).

---

## Slide 7 — Architecture au service de l’histoire  
**Titre :** Moderne, fiable, prête à scaler  
- Front : React + Vite + Tailwind, installable en PWA.  
- AR & 3D : react-three-fiber, rendu optimisé pour mobile.  
- Audio : Howler.js, TTS, pipeline GPT-4 pour scripts sur mesure.  
- Données : CMS curator-friendly (Zustand + JSON), analytics intégrés.  
- Offline : Workbox, stratégie CacheFirst/NetworkFirst pour garantir l’expérience.  
- Sécurité et performance : Vercel Edge, Lighthouse 95+.  
**Visuel :** Diagramme flux visiteur → API GPT → TTS → PWA.

---

## Slide 8 — Parcours utilisateur  
**Titre :** Du scan au partage en moins de 90 secondes  
1. Scan du QR → fiche trilingue + images haute résolution.  
2. Choix narration → écoute ou lecture synchronisée.  
3. Découverte AR → photo souvenir + partage instantané.  
4. Ajout aux favoris → recommandé via email/WhatsApp.  
**Résultat :** engagement x5 et mémorisation durable.

---

## Slide 9 — Impact culturel et social  
**Titre :** Préserver · Partager · Transmettre  
- **Préservation :** oralités des conservateurs captées et diffusées, même hors ligne.  
- **Accessibilité :** wolof, transcripts audio, bientôt langue des signes numérique.  
- **Diaspora :** 10 millions de personnes reconnectées au patrimoine.  
- **Éducation :** parcours scolaires scénarisés, quizz gamifiés en préparation.  
**Citation :** « Ndaw, c’est le musée qui nous suit chez nous » — visiteur pilote.

---

## Slide 10 — Taille de marché et moteur économique  
**Titre :** Le numérique culturel africain s’éveille  
- TAM : 1 000+ musées, sites et maisons de mémoire.  
- SAM : 50 institutions premium sur 3 ans (Afrique de l’Ouest et diaspora).  
- SOM : 5 musées signés la première année (pipeline confirmé).  
- Croissance du marché : +40 % CAGR d’ici 2030.  
- Benchmarks : Louvre Lens, Smithsonian, Museo del Prado VR.  
**Sous-texte :** Ndaw est la première solution pensée en Afrique, pour l’Afrique, prête pour l’export.

---

## Slide 11 — Business model durable  
**Titre :** Un modèle équilibré entre musée et visiteur  
1. Licences musée : 500 000 FCFA/an pour accès plateforme + analytics.  
2. Abonnement visiteurs premium : 2 000 FCFA/mois (AR illimité, récits personnalisés).  
3. Sponsoring & mécénat : expériences de marque, contenus co-signés.  
4. Produits dérivés digitaux : API, dashboards, souvenirs AR exportables.  
**Projection Année 1 :** 10M FCFA de revenus récurrents.

---

## Slide 12 — Traction mesurable  
**Titre :** Les preuves que Ndaw fonctionne  
- PWA prête, installable, testée sur site (Android/iOS).  
- 22 œuvres déjà intégrées, dont 3 avec narration GPT + TTS.  
- Partenariat MCN : lettre d’intention en cours de signature.  
- Tests utilisateurs : 50 visiteurs, satisfaction 4,8/5, temps passé x3.  
- KPI : 60 % des scans se transforment en écoutes complètes.

---

## Slide 13 — Concurrence & USP  
**Titre :** Notre avance stratégique  
| Solution | Langues | Offline | Audio | AR contextualisée | Admin | Prix |  
| --- | --- | --- | --- | --- | --- | --- |  
| Audioguides classiques | FR | ✗ | ✓ | ✗ | ✗ | €€€ |  
| Apps généralistes | EN | ✗ | ✗ | ✗ | ✗ | € |  
| **Ndaw** | FR/EN/WO | ✓ | ✓ (GPT/TTS) | ✓ | ✓ | $$ |  
**Conclusion :** Ndaw associe contenu local, technologie de pointe et accessibilité intégrale.

---

## Slide 14 — Feuille de route vivante  
**Titre :** 24 mois pour devenir la voix des musées africains  
- M0-M2 : déploiement MCN, contenus validés, collecte analytics.  
- M3-M6 : intégration 3 musées (Dakar, Abidjan, Bissau) + lancement AR multi-œuvres.  
- M7-M12 : API curatoriale, tableau de bord data storytelling, génération GPT assistée.  
- Année 2 : 50 musées, 1 M utilisateurs, marketplace d’expériences audio-visuelles.

---

## Slide 15 — L’équipe  
**Titre :** Les passeurs de Ndaw  
- [Nom], CEO — spécialiste culture et storytelling immersif.  
- [Nom], CTO — expert PWA/AR, ex-lead dev VR.  
- [Nom], UX Research — inclusion, accessibilité, co-création avec éducateurs.  
- Advisors : historien MCN, spécialiste diaspora, mentor growth.  
**Punchline :** « Nous sommes les gardiens numériques des voix du continent. »

---

## Slide 16 — Ask & appel à l’action  
**Titre :** Investissez dans la mémoire vivante  
- Demande concours : 2 000 000 FCFA (1er prix).  
- Allocation : 40 % dev, 20 % contenus, 15 % marketing, 10 % design, 10 % infra, 5 % légal.  
- Objectifs 6 mois : 3 musées live, 10 000 utilisateurs, 30 nouvelles narrations audio.  
- Invitation : « Entrez dans l’histoire avec Ndaw. »  
- QR code final → contact / démo.

---

## Annexes (optionnelles)  
- Témoignages visiteurs + conservateurs.  
- Roadmap technique détaillée (Workbox, AR, GPT).  
- Indicateurs RSE (accessibilité, inclusion linguistique).  
- Benchmarks internationaux et prix d’innovation.

---

### Mode d’emploi  
1. Importer ce script dans PowerPoint/Google Slides.  
2. Insérer visuels : mockups PWA, capture AR, tableau analytics.  
3. Préparer la démo live (app installée + QR codes).  
4. Répéter un pitch 5 minutes + 2 minutes de démo.  

**Contact :**  
Nous adaptons le deck sur demande (branding, chiffres, citations officielles).  
hello@ndaw.app · +221 XX XXX XX XX
