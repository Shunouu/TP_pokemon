import { Router } from 'express';
import { DresseurController } from '../controllers/dresseurController';

const router = Router();

router.get('/', DresseurController.getAll);
router.get('/:id', DresseurController.getById);
router.post('/', DresseurController.create);
router.put('/:id', DresseurController.update);
router.delete('/:id', DresseurController.delete);

router.post('/:id/pokemons', DresseurController.ajouterPokemon);
router.delete('/:id/pokemons/:pokemonId', DresseurController.retirerPokemon);
router.post('/:id/soigner', DresseurController.soignerTousPokemons);
router.post('/:id/experience', DresseurController.gagnerExperience);

export default router;
