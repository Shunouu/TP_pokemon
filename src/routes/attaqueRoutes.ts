import { Router } from 'express';
import { AttaqueController } from '../controllers/attaqueController';

const router = Router();

router.get('/', AttaqueController.getAll);
router.get('/:id', AttaqueController.getById);
router.post('/', AttaqueController.create);
router.put('/:id', AttaqueController.update);
router.delete('/:id', AttaqueController.delete);

export default router;

