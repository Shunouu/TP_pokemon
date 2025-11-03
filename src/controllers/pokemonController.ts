import { Request, Response } from 'express';
import { PokemonService } from '../services/PokemonService';

export class PokemonController {
  static async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const pokemons = await PokemonService.getAll();
      res.json(pokemons.map(p => p.toJSON()));
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const pokemon = await PokemonService.getById(id);
      
      if (!pokemon) {
        res.status(404).json({ error: 'Pokémon introuvable' });
        return;
      }
      
      res.json(pokemon.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { nom, lifePoint } = req.body;
      
      if (!nom || !lifePoint) {
        res.status(400).json({ error: 'Nom et lifePoint sont requis' });
        return;
      }

      if (lifePoint <= 0) {
        res.status(400).json({ error: 'lifePoint doit être supérieur à 0' });
        return;
      }

      const pokemon = await PokemonService.create(nom, lifePoint);
      res.status(201).json(pokemon.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { nom, lifePoint } = req.body;
      
      if (!nom || lifePoint === undefined) {
        res.status(400).json({ error: 'Nom et lifePoint sont requis' });
        return;
      }

      if (lifePoint <= 0) {
        res.status(400).json({ error: 'lifePoint doit être supérieur à 0' });
        return;
      }

      const pokemon = await PokemonService.update(id, nom, lifePoint);
      
      if (!pokemon) {
        res.status(404).json({ error: 'Pokémon introuvable' });
        return;
      }
      
      res.json(pokemon.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const success = await PokemonService.delete(id);
      
      if (!success) {
        res.status(404).json({ error: 'Pokémon introuvable' });
        return;
      }
      
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async apprendreAttaque(req: Request, res: Response): Promise<void> {
    try {
      const pokemonId = parseInt(req.params.id);
      const { attaqueId } = req.body;
      
      if (!attaqueId) {
        res.status(400).json({ error: 'attaqueId est requis' });
        return;
      }

      await PokemonService.apprendreAttaque(pokemonId, attaqueId);
      const pokemon = await PokemonService.getById(pokemonId);
      
      if (!pokemon) {
        res.status(404).json({ error: 'Pokémon introuvable' });
        return;
      }
      
      res.json(pokemon.toJSON());
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async retirerAttaque(req: Request, res: Response): Promise<void> {
    try {
      const pokemonId = parseInt(req.params.id);
      const attaqueId = parseInt(req.params.attaqueId);
      
      const success = await PokemonService.retirerAttaque(pokemonId, attaqueId);
      
      if (!success) {
        res.status(404).json({ error: 'Relation Pokémon-Attaque introuvable' });
        return;
      }
      
      const pokemon = await PokemonService.getById(pokemonId);
      res.json(pokemon?.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async soigner(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const pokemon = await PokemonService.soigner(id);
      
      if (!pokemon) {
        res.status(404).json({ error: 'Pokémon introuvable' });
        return;
      }
      
      res.json(pokemon.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
