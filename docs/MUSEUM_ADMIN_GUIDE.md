# Musée des Civilisations Noires – Guide Administrateur

## Accès à l’interface
- Ouvrir `https://ndaw-mcn.vercel.app/admin` (URL à définir lors du déploiement).
- Saisir le mot de passe administrateur communiqué par l’équipe Ndaw.
- En cas d’oubli, contacter `ops@ndaw.app` pour réinitialisation (procédure manuelle pour l’instant).

## Ajouter une œuvre
1. Cliquer sur **“Nouvelle œuvre”**.
2. Renseigner :
   - ID unique (ex : `mcn-021`)
   - Titre et descriptions dans les trois langues (FR/EN/WO)
   - Catégorie, origine, période, matériaux, dimensions
   - URL de l’image haute définition et miniature
   - Fichiers audio (FR/EN/WO) ou liens vers l’espace de stockage
3. Sélectionner les œuvres liées pour la section “Vous aimerez aussi”.
4. Enregistrer et prévisualiser avant publication.

## Mettre à jour un contenu
- Rechercher l’œuvre dans la liste.
- Cliquer sur **“Modifier”**, ajuster les champs nécessaires.
- Sauvegarder : les modifications sont visibles immédiatement dans la PWA (mise en cache automatique par Workbox).

## Gestion des traductions
- Chaque champ texte possède trois onglets (FR/EN/WO).
- Pour les contributions externes, exporter la fiche au format JSON, la faire traduire, puis réimporter.

## Audio guides
- Format recommandé : MP3 128 kbps, <5 Mo.
- Charger le fichier via le bouton **“Importer”** ou copier-coller le lien sécurisé.
- Vérifier la lecture dans l’aperçu administrateur.

## QR codes
- L’outil “QR generator” permet de produire un QR code PDF pour chaque œuvre.
- Choisir la taille (A6/A5) et télécharger pour impression.

## Analytics
- Tableau de bord : vues par œuvre, scans QR, durée d’écoute audio, langue utilisée.
- Export CSV/PDF disponible pour reporting hebdomadaire.

## Bonnes pratiques
- Vérifier les droits d’image avant publication.
- Conserver un ton narratif cohérent dans chaque langue (FR → français standard, EN → anglais international, WO → wolof naturel).
- Tester les nouvelles fiches sur mobile (connexion 3G) pour vérifier l’expérience hors ligne.
