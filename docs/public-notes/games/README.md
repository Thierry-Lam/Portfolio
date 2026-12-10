# Builds des jeux

Ce dossier accueillera les exports jouables et les fichiers téléchargeables des jeux du portfolio.

- `/<slug>/web/` : export navigateur complet, avec `index.html` et tous les fichiers générés par le moteur.
- `/<slug>/downloads/` : archives de téléchargement vérifiées (par exemple Windows ou macOS).

Ce dossier est une note : les `.gitkeep` des sous-dossiers `web/` et `downloads/` ne sont plus dans `public/` (ils seraient publiés dans `dist`). Crée les dossiers `public/games/<slug>/web/` et `downloads/` toi-même au moment d'ajouter un build. Aucun exécutable ni export fictif n'est inclus.

Avant d'ajouter un build, tester son fonctionnement, vérifier les droits de redistribution et mettre à jour les chemins correspondants dans `src/App.tsx` uniquement lorsque les fichiers sont réellement disponibles.
