import { query } from './database';

async function initDatabase() {
  try {
    console.log('Initialisation de la base de données...');

    await query(`
      CREATE TABLE IF NOT EXISTS attaques (
        id SERIAL PRIMARY KEY,
        nom VARCHAR(100) NOT NULL UNIQUE,
        damage INTEGER NOT NULL CHECK (damage > 0),
        usage_limit INTEGER NOT NULL CHECK (usage_limit > 0),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS pokemons (
        id SERIAL PRIMARY KEY,
        nom VARCHAR(100) NOT NULL,
        life_point INTEGER NOT NULL CHECK (life_point > 0),
        life_point_max INTEGER NOT NULL CHECK (life_point_max > 0),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS pokemon_attaques (
        id SERIAL PRIMARY KEY,
        pokemon_id INTEGER NOT NULL REFERENCES pokemons(id) ON DELETE CASCADE,
        attaque_id INTEGER NOT NULL REFERENCES attaques(id) ON DELETE CASCADE,
        current_usage INTEGER DEFAULT 0 CHECK (current_usage >= 0),
        UNIQUE(pokemon_id, attaque_id)
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS dresseurs (
        id SERIAL PRIMARY KEY,
        nom VARCHAR(100) NOT NULL UNIQUE,
        level INTEGER DEFAULT 1 CHECK (level > 0),
        experience INTEGER DEFAULT 0 CHECK (experience >= 0),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS dresseur_pokemons (
        id SERIAL PRIMARY KEY,
        dresseur_id INTEGER NOT NULL REFERENCES dresseurs(id) ON DELETE CASCADE,
        pokemon_id INTEGER NOT NULL REFERENCES pokemons(id) ON DELETE CASCADE,
        UNIQUE(dresseur_id, pokemon_id)
      )
    `);

    const attaquesBase = [
      { nom: 'Tackle', damage: 40, usage_limit: 35 },
      { nom: 'Ember', damage: 40, usage_limit: 25 },
      { nom: 'Water Gun', damage: 40, usage_limit: 25 },
      { nom: 'Vine Whip', damage: 45, usage_limit: 25 },
      { nom: 'Thunder Shock', damage: 40, usage_limit: 30 },
      { nom: 'Rock Throw', damage: 50, usage_limit: 15 },
      { nom: 'Bubble', damage: 40, usage_limit: 30 },
      { nom: 'Quick Attack', damage: 40, usage_limit: 30 },
    ];

    for (const attaque of attaquesBase) {
      await query(
        `INSERT INTO attaques (nom, damage, usage_limit) 
         VALUES ($1, $2, $3) 
         ON CONFLICT (nom) DO NOTHING`,
        [attaque.nom, attaque.damage, attaque.usage_limit]
      );
    }

    const pokemonsBase = [
      { nom: 'Bulbasaur', life_point: 45 },
      { nom: 'Charmander', life_point: 39 },
      { nom: 'Squirtle', life_point: 44 },
      { nom: 'Pikachu', life_point: 35 },
      { nom: 'Pidgey', life_point: 40 },
      { nom: 'Rattata', life_point: 30 },
      { nom: 'Caterpie', life_point: 45 },
      { nom: 'Weedle', life_point: 40 },
      { nom: 'Spearow', life_point: 40 },
      { nom: 'Ekans', life_point: 35 },
    ];

    for (const pokemon of pokemonsBase) {
      await query(
        `INSERT INTO pokemons (nom, life_point, life_point_max) 
         VALUES ($1, $2, $2) 
         ON CONFLICT DO NOTHING`,
        [pokemon.nom, pokemon.life_point]
      );
    }

    console.log('Base de données initialisée avec succès!');
    process.exit(0);
  } catch (error) {
    console.error('Erreur lors de l\'initialisation:', error);
    process.exit(1);
  }
}

initDatabase();
