import { query } from '../config/database';
import { Pokemon } from '../models/Pokemon';
import { Attaque } from '../models/Attaque';
import { AttaqueService } from './AttaqueService';

export class PokemonService {
  static async getAll(): Promise<Pokemon[]> {
    const result = await query(`
      SELECT p.*, 
             COALESCE(p.life_point_max, p.life_point) as life_point_max
      FROM pokemons p 
      ORDER BY p.nom
    `);
    
    // Récupérer les attaques pour chaque pokemon
    const pokemons = await Promise.all(
      result.rows.map(async (row: any) => {
        const pokemon = Pokemon.fromDB(row);
        const attaques = await this.getAttaquesByPokemonId(pokemon.getId()!);
        attaques.forEach(attaque => pokemon.apprendreAttaque(attaque));
        return pokemon;
      })
    );
    
    return pokemons;
  }

  static async getById(id: number): Promise<Pokemon | null> {
    const result = await query('SELECT * FROM pokemons WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return null;
    }
    
    const pokemonData = result.rows[0];
    if (!pokemonData.life_point_max) {
      pokemonData.life_point_max = pokemonData.life_point;
    }
    
    const pokemon = Pokemon.fromDB(pokemonData);
    const attaques = await this.getAttaquesByPokemonId(id);
    attaques.forEach(attaque => pokemon.apprendreAttaque(attaque));
    
    return pokemon;
  }

  static async getAttaquesByPokemonId(pokemonId: number): Promise<Attaque[]> {
    const result = await query(`
      SELECT a.*, pa.current_usage as usage_count
      FROM attaques a
      INNER JOIN pokemon_attaques pa ON a.id = pa.attaque_id
      WHERE pa.pokemon_id = $1
    `, [pokemonId]);
    
    return result.rows.map((row: any) => {
      const attaque = new Attaque(
        row.nom,
        row.damage,
        row.usage_limit,
        row.id,
        row.usage_count || 0
      );
      return attaque;
    });
  }

  static async create(nom: string, lifePoint: number): Promise<Pokemon> {
    const result = await query(
      'INSERT INTO pokemons (nom, life_point, life_point_max) VALUES ($1, $2, $2) RETURNING *',
      [nom, lifePoint]
    );
    return Pokemon.fromDB(result.rows[0]);
  }

  static async update(id: number, nom: string, lifePoint: number): Promise<Pokemon | null> {
    const current = await query('SELECT life_point_max FROM pokemons WHERE id = $1', [id]);
    if (current.rows.length === 0) {
      return null;
    }
    
    const result = await query(
      'UPDATE pokemons SET nom = $1, life_point = $2 WHERE id = $3 RETURNING *',
      [nom, lifePoint, id]
    );
    
    if (result.rows.length === 0) {
      return null;
    }
    
    const pokemon = Pokemon.fromDB(result.rows[0]);
    const attaques = await this.getAttaquesByPokemonId(id);
    attaques.forEach(attaque => pokemon.apprendreAttaque(attaque));
    
    return pokemon;
  }

  static async delete(id: number): Promise<boolean> {
    const result = await query('DELETE FROM pokemons WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  static async apprendreAttaque(pokemonId: number, attaqueId: number): Promise<boolean> {
    const pokemon = await this.getById(pokemonId);
    if (!pokemon) {
      throw new Error('Pokémon introuvable');
    }
    
    // Vérifier la limite de 4 attaques
    if (pokemon.getAttaques().length >= 4) {
      throw new Error('Le Pokémon a déjà 4 attaques (limite atteinte)');
    }

    const attaque = await AttaqueService.getById(attaqueId);
    if (!attaque) {
      throw new Error('Attaque introuvable');
    }

    const existing = await query(
      'SELECT * FROM pokemon_attaques WHERE pokemon_id = $1 AND attaque_id = $2',
      [pokemonId, attaqueId]
    );
    
    if (existing.rows.length > 0) {
      throw new Error('Le Pokémon connaît déjà cette attaque');
    }

    await query(
      'INSERT INTO pokemon_attaques (pokemon_id, attaque_id, current_usage) VALUES ($1, $2, 0)',
      [pokemonId, attaqueId]
    );
    
    return true;
  }

  static async retirerAttaque(pokemonId: number, attaqueId: number): Promise<boolean> {
    const result = await query(
      'DELETE FROM pokemon_attaques WHERE pokemon_id = $1 AND attaque_id = $2',
      [pokemonId, attaqueId]
    );
    return result.rowCount !== null && result.rowCount > 0;
  }

  static async soigner(id: number): Promise<Pokemon | null> {
    const pokemon = await this.getById(id);
    if (!pokemon) {
      return null;
    }

    pokemon.seSoigner();
    
    await query(
      'UPDATE pokemons SET life_point = life_point_max WHERE id = $1',
      [id]
    );
    
    // Réinitialise les compteurs d'usage
    await query(
      'UPDATE pokemon_attaques SET current_usage = 0 WHERE pokemon_id = $1',
      [id]
    );
    
    return await this.getById(id);
  }

  static async updateLifePoint(pokemonId: number, lifePoint: number): Promise<void> {
    await query(
      'UPDATE pokemons SET life_point = $1 WHERE id = $2',
      [lifePoint, pokemonId]
    );
  }

  static async updateAttaqueUsage(pokemonId: number, attaqueId: number, usageCount: number): Promise<void> {
    await query(
      'UPDATE pokemon_attaques SET current_usage = $1 WHERE pokemon_id = $2 AND attaque_id = $3',
      [usageCount, pokemonId, attaqueId]
    );
  }
}
