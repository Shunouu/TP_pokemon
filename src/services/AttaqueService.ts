import { query } from '../config/database';
import { Attaque } from '../models/Attaque';

export class AttaqueService {
  static async getAll(): Promise<Attaque[]> {
    const result = await query('SELECT * FROM attaques ORDER BY nom');
    return result.rows.map((row: any) => Attaque.fromDB(row));
  }

  static async getById(id: number): Promise<Attaque | null> {
    const result = await query('SELECT * FROM attaques WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return null;
    }
    return Attaque.fromDB(result.rows[0]);
  }

  static async create(nom: string, damage: number, usageLimit: number): Promise<Attaque> {
    const result = await query(
      'INSERT INTO attaques (nom, damage, usage_limit) VALUES ($1, $2, $3) RETURNING *',
      [nom, damage, usageLimit]
    );
    return Attaque.fromDB(result.rows[0]);
  }

  static async update(id: number, nom: string, damage: number, usageLimit: number): Promise<Attaque | null> {
    const result = await query(
      'UPDATE attaques SET nom = $1, damage = $2, usage_limit = $3 WHERE id = $4 RETURNING *',
      [nom, damage, usageLimit, id]
    );
    if (result.rows.length === 0) {
      return null;
    }
    return Attaque.fromDB(result.rows[0]);
  }

  static async delete(id: number): Promise<boolean> {
    const result = await query('DELETE FROM attaques WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}
