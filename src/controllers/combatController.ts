import { Request, Response } from 'express';
import { CombatService } from '../services/CombatService';

export class CombatController {
  static async defiAleatoire(req: Request, res: Response): Promise<void> {
    try {
      const { dresseurId1, dresseurId2 } = req.body;
      if (!dresseurId1 || !dresseurId2) {
        res.status(400).json({ error: 'dresseurId1 et dresseurId2 sont requis' });
        return;
      }
      const resultat = await CombatService.defiAleatoire(dresseurId1, dresseurId2);
      res.json(resultat);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async arene1(req: Request, res: Response): Promise<void> {
    try {
      const { dresseurId1, dresseurId2 } = req.body;
      if (!dresseurId1 || !dresseurId2) {
        res.status(400).json({ error: 'dresseurId1 et dresseurId2 sont requis' });
        return;
      }
      const resultat = await CombatService.arene1(dresseurId1, dresseurId2);
      res.json(resultat);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async defiDeterministe(req: Request, res: Response): Promise<void> {
    try {
      const { dresseurId1, dresseurId2 } = req.body;
      if (!dresseurId1 || !dresseurId2) {
        res.status(400).json({ error: 'dresseurId1 et dresseurId2 sont requis' });
        return;
      }
      const resultat = await CombatService.defiDeterministe(dresseurId1, dresseurId2);
      res.json(resultat);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async arene2(req: Request, res: Response): Promise<void> {
    try {
      const { dresseurId1, dresseurId2 } = req.body;
      if (!dresseurId1 || !dresseurId2) {
        res.status(400).json({ error: 'dresseurId1 et dresseurId2 sont requis' });
        return;
      }
      const resultat = await CombatService.arene2(dresseurId1, dresseurId2);
      res.json(resultat);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
