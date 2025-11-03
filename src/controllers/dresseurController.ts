import { Request, Response } from 'express';
import { DresseurService } from '../services/DresseurService';

export class DresseurController {
  static async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const dresseurs = await DresseurService.getAll();
      res.json(dresseurs.map(d => d.toJSON()));
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const dresseur = await DresseurService.getById(id);
      
      if (!dresseur) {
        res.status(404).json({ error: 'Dresseur introuvable' });
        return;
      }
      
      res.json(dresseur.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { nom } = req.body;
      
      if (!nom) {
        res.status(400).json({ error: 'Nom est requis' });
        return;
      }

      const dresseur = await DresseurService.create(nom);
      res.status(201).json(dresseur.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { nom, level, experience } = req.body;
      
      if (!nom) {
        res.status(400).json({ error: 'Nom est requis' });
        return;
      }

      const dresseur = await DresseurService.update(id, nom, level, experience);
      
      if (!dresseur) {
        res.status(404).json({ error: 'Dresseur introuvable' });
        return;
      }
      
      res.json(dresseur.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const success = await DresseurService.delete(id);
      
      if (!success) {
        res.status(404).json({ error: 'Dresseur introuvable' });
        return;
      }
      
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async ajouterPokemon(req: Request, res: Response): Promise<void> {
    try {
      const dresseurId = parseInt(req.params.id);
      const { pokemonId } = req.body;
      
      if (!pokemonId) {
        res.status(400).json({ error: 'pokemonId est requis' });
        return;
      }

      await DresseurService.ajouterPokemon(dresseurId, pokemonId);
      const dresseur = await DresseurService.getById(dresseurId);
      
      if (!dresseur) {
        res.status(404).json({ error: 'Dresseur introuvable' });
        return;
      }
      
      res.json(dresseur.toJSON());
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async retirerPokemon(req: Request, res: Response): Promise<void> {
    try {
      const dresseurId = parseInt(req.params.id);
      const pokemonId = parseInt(req.params.pokemonId);
      
      const success = await DresseurService.retirerPokemon(dresseurId, pokemonId);
      
      if (!success) {
        res.status(404).json({ error: 'Relation Dresseur-Pokémon introuvable' });
        return;
      }
      
      const dresseur = await DresseurService.getById(dresseurId);
      res.json(dresseur?.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async soignerTousPokemons(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const dresseur = await DresseurService.soignerTousPokemons(id);
      
      if (!dresseur) {
        res.status(404).json({ error: 'Dresseur introuvable' });
        return;
      }
      
      res.json(dresseur.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async gagnerExperience(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { experience } = req.body;
      
      if (!experience || experience <= 0) {
        res.status(400).json({ error: 'experience doit être un nombre positif' });
        return;
      }

      const dresseur = await DresseurService.gagnerExperience(id, experience);
      
      if (!dresseur) {
        res.status(404).json({ error: 'Dresseur introuvable' });
        return;
      }
      
      res.json(dresseur.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
