import { Router } from 'express';
import { CombatController } from '../controllers/combatController';

const router = Router();

router.post('/defi-aleatoire', CombatController.defiAleatoire);
router.post('/arene1', CombatController.arene1);
router.post('/defi-deterministe', CombatController.defiDeterministe);
router.post('/arene2', CombatController.arene2);

export default router;

