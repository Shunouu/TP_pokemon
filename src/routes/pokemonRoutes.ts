import { Router } from 'express';
import { PokemonController } from '../controllers/pokemonController';

const router = Router();

router.get('/', PokemonController.getAll);
router.get('/:id', PokemonController.getById);
router.post('/', PokemonController.create);
router.put('/:id', PokemonController.update);
router.delete('/:id', PokemonController.delete);

router.post('/:id/attaques', PokemonController.apprendreAttaque);
router.delete('/:id/attaques/:attaqueId', PokemonController.retirerAttaque);
router.post('/:id/soigner', PokemonController.soigner);

export default router;
