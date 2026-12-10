# Builds des jeux

Ce dossier accueillera les exports jouables et les fichiers téléchargeables des jeux du portfolio.

- `/<slug>/web/` : export navigateur complet, avec `index.html` et tous les fichiers générés par le moteur.
- `/<slug>/downloads/` : archives de téléchargement vérifiées (par exemple Windows ou macOS).

Ce dossier est une note : le README reste ici (hors de `public/`). Les `.gitkeep` des sous-dossiers `public/games/<slug>/web/` et `downloads/` sont de retour pour garder l'arborescence. Les `.gitkeep` vides sont copiés dans `dist` (constat de niveau 1 de la cybersécurité, accepté pour garder les dossiers). Aucun exécutable ni export fictif n'est inclus.

Avant d'ajouter un build, tester son fonctionnement, vérifier les droits de redistribution et mettre à jour les chemins correspondants dans `src/App.tsx` uniquement lorsque les fichiers sont réellement disponibles.
