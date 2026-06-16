# Troubleshooting – Ndaw MCN

## Caméra indisponible
- Symptômes : message « Permission caméra refusée ».
- Actions : vérifier HTTPS, autoriser la caméra dans le navigateur, essayer l’entrée manuelle.

## Audio ne se lance pas
- Symptômes : bouton Play inactif ou erreur « Audio load error ».
- Actions : vérifier la disponibilité du fichier, tester une autre langue, recharger la page.
- Hors ligne : télécharger la piste via le bouton « Télécharger » pour éviter les coupures réseau.

## Mode hors ligne
- Symptômes : images manquantes ou erreurs réseau.
- Actions : vérifier que la page a été visitée au moins une fois en ligne, purger le cache (`Application → Storage`).

## QR code inexploitable
- Symptômes : lecture difficile du QR depuis l’écran détail.
- Actions : recharger la page pour régénérer le QR, utiliser le lien direct via « Partager ».

## Build TypeScript échoue
- Actions : `pnpm exec tsc --noEmit` pour identifier l’erreur, vérifier les modules non typés et compléter les déclarations dans `src/types/global.d.ts`.

## Dépendances
- Si `pnpm install` échoue sur une version (ex : html5-qrcode), vérifier `package.json` et figer sur la dernière version publiée.
