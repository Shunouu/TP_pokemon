# API REST Pokémon - Système de jeu simplifié

API REST développée avec **Express.js**, **TypeScript** et **PostgreSQL** pour gérer un système de jeu Pokémon simplifié, inspiré des couleurs Rouge, Vert et Bleu.

## 📋 Description

Ce projet implémente une architecture **MVC (Model-View-Controller)** avec une approche **Programmation Orientée Objet (POO)** pour gérer :

- **Pokémon** avec leurs points de vie et attaques
- **Attaques** avec dégâts et limite d'usage
- **Dresseurs** avec niveau, expérience et équipe de Pokémon
- **Système de combat** avec différents modes (aléatoire, déterministe, arènes)

## 🏗️ Architecture

```
pokemon-api/
├── src/
│   ├── server.ts              # Point d'entrée de l'application
│   ├── config/
│   │   ├── database.ts        # Configuration PostgreSQL
│   │   └── initDatabase.ts    # Script d'initialisation de la BDD
│   ├── models/                # Modèles POO (couche données)
│   │   ├── Attaque.ts
│   │   ├── Pokemon.ts
│   │   └── Dresseur.ts
│   ├── controllers/           # Contrôleurs (logique de traitement)
│   │   ├── attaqueController.ts
│   │   ├── pokemonController.ts
│   │   ├── dresseurController.ts
│   │   └── combatController.ts
│   ├── services/              # Services métier (logique business en POO)
│   │   ├── AttaqueService.ts
│   │   ├── PokemonService.ts
│   │   ├── DresseurService.ts
│   │   └── CombatService.ts
│   ├── routes/                # Définition des routes
│   │   ├── attaqueRoutes.ts
│   │   ├── pokemonRoutes.ts
│   │   ├── dresseurRoutes.ts
│   │   └── combatRoutes.ts
│   └── middlewares/           # Middlewares personnalisés
│       └── errorHandler.ts
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Installation

### Prérequis

- **Node.js** (v16 ou supérieur)
- **PostgreSQL** (v12 ou supérieur)
- **npm** ou **yarn**

### Étapes d'installation

1. **Cloner ou télécharger le projet**

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer la base de données PostgreSQL**

   Créer un fichier `.env` à la racine du projet :
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=pokemon_db
   DB_USER=postgres
   DB_PASSWORD=postgres
   
   PORT=3000
   NODE_ENV=development
   ```

   Créer la base de données PostgreSQL :
   ```sql
   CREATE DATABASE pokemon_db;
   ```

4. **Initialiser la base de données**
   ```bash
   npm run init-db
   ```

5. **Démarrer le serveur**

   En mode développement (avec hot-reload) :
   ```bash
   npm run dev
   ```

   En mode production :
   ```bash
   npm run build
   npm start
   ```

Le serveur sera accessible sur `http://localhost:3000`

## 📦 Dépendances

### Production
- **express** : Framework web
- **pg** : Client PostgreSQL
- **dotenv** : Gestion des variables d'environnement
- **cors** : Support CORS

### Développement
- **typescript** : Compilateur TypeScript
- **ts-node-dev** : Exécution TypeScript en mode développement
- **@types/express**, **@types/node**, **@types/pg**, **@types/cors** : Types TypeScript

## 🎯 Fonctionnalités

### Gestion des Attaques

- ✅ Lister toutes les attaques : `GET /api/attaques`
- ✅ Voir une attaque : `GET /api/attaques/:id`
- ✅ Créer une attaque : `POST /api/attaques`
- ✅ Modifier une attaque : `PUT /api/attaques/:id`
- ✅ Supprimer une attaque : `DELETE /api/attaques/:id`

### Gestion des Pokémon

- ✅ Lister tous les Pokémon : `GET /api/pokemons`
- ✅ Voir un Pokémon : `GET /api/pokemons/:id`
- ✅ Créer un Pokémon : `POST /api/pokemons`
- ✅ Modifier un Pokémon : `PUT /api/pokemons/:id`
- ✅ Supprimer un Pokémon : `DELETE /api/pokemons/:id`
- ✅ Apprendre une attaque : `POST /api/pokemons/:id/attaques`
- ✅ Retirer une attaque : `DELETE /api/pokemons/:id/attaques/:attaqueId`
- ✅ Soigner un Pokémon : `POST /api/pokemons/:id/soigner`

### Gestion des Dresseurs

- ✅ Lister tous les dresseurs : `GET /api/dresseurs`
- ✅ Voir un dresseur : `GET /api/dresseurs/:id`
- ✅ Créer un dresseur : `POST /api/dresseurs`
- ✅ Modifier un dresseur : `PUT /api/dresseurs/:id`
- ✅ Supprimer un dresseur : `DELETE /api/dresseurs/:id`
- ✅ Ajouter un Pokémon : `POST /api/dresseurs/:id/pokemons`
- ✅ Retirer un Pokémon : `DELETE /api/dresseurs/:id/pokemons/:pokemonId`
- ✅ Soigner tous les Pokémon (taverne) : `POST /api/dresseurs/:id/soigner`
- ✅ Gagner de l'expérience : `POST /api/dresseurs/:id/experience`

### Système de Combat

- ✅ **Défi aléatoire** : `POST /api/combats/defi-aleatoire`
  - Deux dresseurs soignent leurs Pokémon
  - Choisissent un Pokémon aléatoire
  - Combattent jusqu'à ce qu'un des deux perde tous ses PV

- ✅ **Arène 1** : `POST /api/combats/arene1`
  - 100 combats aléatoires successifs
  - Le dresseur avec le plus haut niveau (ou expérience en cas d'égalité) gagne

- ✅ **Défi déterministe** : `POST /api/combats/defi-deterministe`
  - Chaque dresseur choisit son Pokémon avec le plus de PV
  - Combat sans taverne (pas de soin avant)

- ✅ **Arène 2** : `POST /api/combats/arene2`
  - 100 combats déterministes consécutifs
  - Arrêt si un dresseur perd tous ses Pokémon

## 🔍 Concepts POO Démontrés

### 1. **Classes et Encapsulation**

- **Attaque** : Gère les dégâts, limite d'usage, compteur d'usage
- **Pokemon** : Gère les PV, attaques (max 4), méthodes de combat
- **Dresseur** : Gère le niveau, l'expérience, l'équipe de Pokémon

### 2. **Méthodes d'Instance**

- `pokemon.apprendreAttaque(attaque)` : Ajoute une attaque (max 4, sans doublon)
- `pokemon.seSoigner()` : Restaure les PV et réinitialise les attaques
- `pokemon.attaquer(cible)` : Attaque aléatoire avec une attaque disponible
- `dresseur.gagnerExperience(exp)` : Augmente l'expérience et monte de niveau (exp >= 10)

### 3. **Relations entre Objets**

- **Pokémon ↔ Attaques** : Relation many-to-many (un Pokémon peut avoir jusqu'à 4 attaques)
- **Dresseur ↔ Pokémon** : Relation many-to-many (un dresseur peut avoir plusieurs Pokémon)

### 4. **Logique Métier**

- Services séparés pour chaque entité
- Gestion des erreurs et validation
- Transactions implicites via les services

## 📚 Exemples d'utilisation

### Créer un dresseur

```bash
POST /api/dresseurs
Content-Type: application/json

{
  "nom": "Sacha"
}
```

### Créer un Pokémon

```bash
POST /api/pokemons
Content-Type: application/json

{
  "nom": "Pikachu",
  "lifePoint": 35
}
```

### Ajouter un Pokémon à un dresseur

```bash
POST /api/dresseurs/1/pokemons
Content-Type: application/json

{
  "pokemonId": 1
}
```

### Apprendre une attaque à un Pokémon

```bash
POST /api/pokemons/1/attaques
Content-Type: application/json

{
  "attaqueId": 1
}
```

### Lancer un défi aléatoire

```bash
POST /api/combats/defi-aleatoire
Content-Type: application/json

{
  "dresseurId1": 1,
  "dresseurId2": 2
}
```

### Réponse d'un combat

```json
{
  "gagnant": "Sacha",
  "pokemon1": "Pikachu",
  "pokemon2": "Bulbasaur",
  "pvFinal1": 0,
  "pvFinal2": 25,
  "tours": 15,
  "historique": [
    "⚔️ Combat entre Sacha (Pikachu) et Régis (Bulbasaur)",
    "🔵 Pikachu: 35/35 PV",
    "🔴 Bulbasaur: 45/45 PV",
    "Tour 1: Pikachu utilise Thunder Shock et inflige 40 dégâts à Bulbasaur!",
    "..."
  ]
}
```

## 🎓 Points d'Apprentissage

Ce projet illustre :

- ✅ Architecture MVC avec TypeScript
- ✅ Programmation Orientée Objet en TypeScript
- ✅ Relations many-to-many dans PostgreSQL
- ✅ Services métier séparés des contrôleurs
- ✅ Routes RESTful complètes
- ✅ Gestion des erreurs centralisée
- ✅ Validation des données
- ✅ Logique de combat complexe

## 🛠️ Scripts NPM

- `npm run build` : Compiler le TypeScript
- `npm start` : Démarrer le serveur en production
- `npm run dev` : Démarrer en mode développement (hot-reload)
- `npm run init-db` : Initialiser la base de données

## 📝 Notes

- Les Pokémon peuvent avoir maximum **4 attaques** (pas de doublon)
- Les attaques ont une **limite d'usage** qui se réinitialise au soin
- Les dresseurs gagnent un **niveau** quand leur expérience atteint **10**
- Les combats sont limités à **100 tours** maximum pour éviter les boucles infinies

## 🐛 Dépannage

### Erreur de connexion à PostgreSQL

Vérifiez que :
- PostgreSQL est démarré
- Les informations dans `.env` sont correctes
- La base de données `pokemon_db` existe

### Erreur lors de l'initialisation de la BDD

Assurez-vous que :
- PostgreSQL est accessible
- L'utilisateur a les droits nécessaires
- Le fichier `.env` est correctement configuré

## 📄 Licence

Ce projet est un exemple éducatif développé dans le cadre d'un cours de développement back-end.

