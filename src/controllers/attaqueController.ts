import { Request, Response } from 'express';
import { AttaqueService } from '../services/AttaqueService';

export class AttaqueController {
  static async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const attaques = await AttaqueService.getAll();
      res.json(attaques.map(a => a.toJSON()));
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const attaque = await AttaqueService.getById(id);
      
      if (!attaque) {
        res.status(404).json({ error: 'Attaque introuvable' });
        return;
      }
      
      res.json(attaque.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { nom, damage, usageLimit } = req.body;
      
      if (!nom || !damage || !usageLimit) {
        res.status(400).json({ error: 'Nom, damage et usageLimit sont requis' });
        return;
      }

      if (damage <= 0 || usageLimit <= 0) {
        res.status(400).json({ error: 'Damage et usageLimit doivent être supérieurs à 0' });
        return;
      }

      const attaque = await AttaqueService.create(nom, damage, usageLimit);
      res.status(201).json(attaque.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { nom, damage, usageLimit } = req.body;
      
      if (!nom || !damage || !usageLimit) {
        res.status(400).json({ error: 'Nom, damage et usageLimit sont requis' });
        return;
      }

      if (damage <= 0 || usageLimit <= 0) {
        res.status(400).json({ error: 'Damage et usageLimit doivent être supérieurs à 0' });
        return;
      }

      const attaque = await AttaqueService.update(id, nom, damage, usageLimit);
      
      if (!attaque) {
        res.status(404).json({ error: 'Attaque introuvable' });
        return;
      }
      
      res.json(attaque.toJSON());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const success = await AttaqueService.delete(id);
      
      if (!success) {
        res.status(404).json({ error: 'Attaque introuvable' });
        return;
      }
      
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
