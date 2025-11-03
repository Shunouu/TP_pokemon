import { query } from '../config/database';
import { Dresseur } from '../models/Dresseur';
import { Pokemon } from '../models/Pokemon';
import { PokemonService } from './PokemonService';

export class DresseurService {
  static async getAll(): Promise<Dresseur[]> {
    const result = await query('SELECT * FROM dresseurs ORDER BY nom');
    
    const dresseurs = await Promise.all(
      result.rows.map(async (row: any) => {
        const dresseur = Dresseur.fromDB(row);
        const pokemons = await this.getPokemonsByDresseurId(dresseur.getId()!);
        pokemons.forEach(pokemon => dresseur.ajouterPokemon(pokemon));
        return dresseur;
      })
    );
    
    return dresseurs;
  }

  static async getById(id: number): Promise<Dresseur | null> {
    const result = await query('SELECT * FROM dresseurs WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return null;
    }
    
    const dresseur = Dresseur.fromDB(result.rows[0]);
    const pokemons = await this.getPokemonsByDresseurId(id);
    pokemons.forEach(pokemon => dresseur.ajouterPokemon(pokemon));
    
    return dresseur;
  }

  static async getPokemonsByDresseurId(dresseurId: number): Promise<Pokemon[]> {
    const result = await query(`
      SELECT p.*
      FROM pokemons p
      INNER JOIN dresseur_pokemons dp ON p.id = dp.pokemon_id
      WHERE dp.dresseur_id = $1
    `, [dresseurId]);
    
    const pokemons = await Promise.all(
      result.rows.map(async (row: any) => {
        if (!row.life_point_max) {
          row.life_point_max = row.life_point;
        }
        return await PokemonService.getById(row.id);
      })
    );
    
    return pokemons.filter(p => p !== null) as Pokemon[];
  }

  // Ajoute un pokemon aléatoire au dresseur à la création
  static async create(nom: string): Promise<Dresseur> {
    const result = await query(
      'INSERT INTO dresseurs (nom, level, experience) VALUES ($1, 1, 0) RETURNING *',
      [nom]
    );
    const dresseur = Dresseur.fromDB(result.rows[0]);
    
    const pokemonsDispo = await query('SELECT id FROM pokemons ORDER BY RANDOM() LIMIT 1');
    if (pokemonsDispo.rows.length > 0) {
      await query(
        'INSERT INTO dresseur_pokemons (dresseur_id, pokemon_id) VALUES ($1, $2)',
        [dresseur.getId(), pokemonsDispo.rows[0].id]
      );
    }
    
    return await this.getById(dresseur.getId()!) || dresseur;
  }

  static async update(id: number, nom: string, level?: number, experience?: number): Promise<Dresseur | null> {
    if (level !== undefined && experience !== undefined) {
      const result = await query(
        'UPDATE dresseurs SET nom = $1, level = $2, experience = $3 WHERE id = $4 RETURNING *',
        [nom, level, experience, id]
      );
      if (result.rows.length === 0) {
        return null;
      }
    } else {
      const result = await query(
        'UPDATE dresseurs SET nom = $1 WHERE id = $2 RETURNING *',
        [nom, id]
      );
      if (result.rows.length === 0) {
        return null;
      }
    }
    
    return await this.getById(id);
  }

  static async delete(id: number): Promise<boolean> {
    const result = await query('DELETE FROM dresseurs WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  static async ajouterPokemon(dresseurId: number, pokemonId: number): Promise<boolean> {
    const dresseur = await this.getById(dresseurId);
    if (!dresseur) {
      throw new Error('Dresseur introuvable');
    }

    const pokemon = await PokemonService.getById(pokemonId);
    if (!pokemon) {
      throw new Error('Pokémon introuvable');
    }

    // Vérifier si le pokemon n'est pas déjà dans l'équipe
    const existing = await query(
      'SELECT * FROM dresseur_pokemons WHERE dresseur_id = $1 AND pokemon_id = $2',
      [dresseurId, pokemonId]
    );
    
    if (existing.rows.length > 0) {
      throw new Error('Le dresseur a déjà ce Pokémon');
    }

    await query(
      'INSERT INTO dresseur_pokemons (dresseur_id, pokemon_id) VALUES ($1, $2)',
      [dresseurId, pokemonId]
    );
    
    return true;
  }

  static async retirerPokemon(dresseurId: number, pokemonId: number): Promise<boolean> {
    const result = await query(
      'DELETE FROM dresseur_pokemons WHERE dresseur_id = $1 AND pokemon_id = $2',
      [dresseurId, pokemonId]
    );
    return result.rowCount !== null && result.rowCount > 0;
  }

  static async soignerTousPokemons(dresseurId: number): Promise<Dresseur | null> {
    const dresseur = await this.getById(dresseurId);
    if (!dresseur) {
      return null;
    }

    for (const pokemon of dresseur.getPokemons()) {
      await PokemonService.soigner(pokemon.getId()!);
    }

    return await this.getById(dresseurId);
  }

  static async gagnerExperience(dresseurId: number, exp: number): Promise<Dresseur | null> {
    const dresseur = await this.getById(dresseurId);
    if (!dresseur) {
      return null;
    }

    let newExperience = dresseur.getExperience() + exp;
    let newLevel = dresseur.getLevel();

    // Passe au niveau supérieur quand exp >= 10
    while (newExperience >= 10) {
      newExperience -= 10;
      newLevel++;
    }

    return await this.update(dresseurId, dresseur.getNom(), newLevel, newExperience);
  }
}
