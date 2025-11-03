# Dossier Views

Ce dossier contient les templates de vues pour l'application (structure MVC).

## Structure

```
views/
├── layout.ejs          # Template de base réutilisable
└── index.ejs           # Page principale avec toutes les sections
```

Actuellement, toute l'interface est dans `index.ejs` qui utilise une approche Single Page Application (SPA) avec des onglets pour gérer :
- Les Pokémon
- Les Dresseurs
- Les Attaques
- Les Combats

## Utilisation

L'application utilise EJS comme moteur de template. Les contrôleurs utilisent `res.render('index')` pour servir la vue principale.
