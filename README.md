# API REST Pokémon

Projet d'API REST pour gérer un système de jeu Pokémon simplifié. Développé avec Express.js, TypeScript et PostgreSQL.

## Description

Ce projet utilise une architecture MVC avec de la programmation orientée objet pour créer un système de gestion de Pokémon. Il permet de gérer des Pokémon, des attaques, des dresseurs et de faire des combats.

## Structure du projet

```
src/
├── server.ts          # Point d'entrée
├── config/            # Configuration de la base de données
├── models/            # Classes pour Attaque, Pokemon, Dresseur
├── controllers/       # Gestion des requêtes HTTP
├── services/          # Logique métier
├── routes/            # Routes de l'API
├── middlewares/       # Gestion des erreurs
└── views/             # Templates EJS
public/
├── css/               # Styles
└── js/                # Scripts JavaScript
```

## Installation

### Ce qu'il faut avoir

- Node.js (version 16 ou plus)
- PostgreSQL (version 12 ou plus)
- npm

### Mise en place

1. Installer les dépendances
   ```bash
   npm install
   ```

2. Créer le fichier `.env` à la racine
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=pokemon_db
   DB_USER=postgres
   DB_PASSWORD=postgres
   PORT=3000
   ```

3. Créer la base de données dans PostgreSQL
   ```sql
   CREATE DATABASE pokemon_db;
   ```

4. Initialiser la base de données
   ```bash
   npm run init-db
   ```

5. Lancer le serveur
   ```bash
   npm run dev
   ```

Le serveur sera disponible sur `http://localhost:3000`

## Fonctionnalités

### Attaques

- Lister toutes les attaques : `GET /api/attaques`
- Voir une attaque : `GET /api/attaques/:id`
- Créer une attaque : `POST /api/attaques`
- Modifier une attaque : `PUT /api/attaques/:id`
- Supprimer une attaque : `DELETE /api/attaques/:id`

### Pokémon

- Lister tous les Pokémon : `GET /api/pokemons`
- Voir un Pokémon : `GET /api/pokemons/:id`
- Créer un Pokémon : `POST /api/pokemons`
- Modifier un Pokémon : `PUT /api/pokemons/:id`
- Supprimer un Pokémon : `DELETE /api/pokemons/:id`
- Apprendre une attaque : `POST /api/pokemons/:id/attaques`
- Retirer une attaque : `DELETE /api/pokemons/:id/attaques/:attaqueId`
- Soigner un Pokémon : `POST /api/pokemons/:id/soigner`

### Dresseurs

- Lister tous les dresseurs : `GET /api/dresseurs`
- Voir un dresseur : `GET /api/dresseurs/:id`
- Créer un dresseur : `POST /api/dresseurs` (un Pokémon aléatoire est ajouté automatiquement)
- Modifier un dresseur : `PUT /api/dresseurs/:id`
- Supprimer un dresseur : `DELETE /api/dresseurs/:id`
- Ajouter un Pokémon : `POST /api/dresseurs/:id/pokemons`
- Retirer un Pokémon : `DELETE /api/dresseurs/:id/pokemons/:pokemonId`
- Soigner tous les Pokémon : `POST /api/dresseurs/:id/soigner`
- Gagner de l'expérience : `POST /api/dresseurs/:id/experience`

### Combats

- Défi aléatoire : `POST /api/combats/defi-aleatoire`
  - Les deux dresseurs soignent leurs Pokémon
  - Chacun choisit un Pokémon au hasard
  - Combat jusqu'à ce qu'un des deux perde tous ses PV (max 10 tours)

- Arène 1 : `POST /api/combats/arene1`
  - 100 combats aléatoires
  - Le gagnant est celui avec le plus haut niveau (ou expérience si égalité)

- Défi déterministe : `POST /api/combats/defi-deterministe`
  - Chaque dresseur prend son Pokémon avec le plus de PV
  - Pas de soin avant le combat

- Arène 2 : `POST /api/combats/arene2`
  - 100 combats déterministes
  - S'arrête si un dresseur n'a plus de Pokémon vivants

## Programmation orientée objet

Le projet utilise des classes pour représenter les entités :

- **Classe Attaque** : gère les dégâts et la limite d'usage
- **Classe Pokemon** : gère les points de vie et les attaques (max 4)
- **Classe Dresseur** : gère le niveau, l'expérience et l'équipe de Pokémon

Chaque classe a ses propres méthodes :
- `pokemon.apprendreAttaque()` : ajoute une attaque (max 4, pas de doublon)
- `pokemon.seSoigner()` : remet les PV au maximum et réinitialise les attaques
- `pokemon.attaquer()` : attaque un autre Pokémon avec une attaque aléatoire
- `dresseur.gagnerExperience()` : augmente l'expérience et monte de niveau si exp >= 10

Les relations entre les objets sont gérées avec des relations many-to-many dans PostgreSQL :
- Un Pokémon peut avoir plusieurs attaques (max 4)
- Un dresseur peut avoir plusieurs Pokémon

## Exemples d'utilisation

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

### Lancer un combat

```bash
POST /api/combats/defi-aleatoire
Content-Type: application/json

{
  "dresseurId1": 1,
  "dresseurId2": 2
}
```

## Scripts disponibles

- `npm run dev` : Lancer en mode développement
- `npm run build` : Compiler le TypeScript
- `npm start` : Lancer en mode production
- `npm run init-db` : Initialiser la base de données

## Règles importantes

- Un Pokémon peut avoir maximum 4 attaques (pas de doublon)
- Les attaques ont une limite d'usage qui se réinitialise quand on soigne le Pokémon
- Un dresseur gagne un niveau quand son expérience atteint 10
- Les combats sont limités à 10 tours maximum

## Problèmes fréquents

Si vous avez une erreur de connexion à PostgreSQL :
- Vérifiez que PostgreSQL est bien démarré
- Vérifiez les informations dans le fichier `.env`
- Assurez-vous que la base de données `pokemon_db` existe

Si l'initialisation de la base de données échoue :
- Vérifiez que PostgreSQL est accessible
- Vérifiez que l'utilisateur a les droits nécessaires
- Vérifiez que le fichier `.env` est bien configuré
