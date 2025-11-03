import { Dresseur } from '../models/Dresseur';
import { DresseurService } from './DresseurService';

export class CombatService {
  static async defiAleatoire(dresseurId1: number, dresseurId2: number): Promise<any> {
    const dresseur1 = await DresseurService.getById(dresseurId1);
    const dresseur2 = await DresseurService.getById(dresseurId2);

    if (!dresseur1 || !dresseur2) {
      throw new Error('Un ou plusieurs dresseurs introuvables');
    }

    // Soigne avant le combat
    await DresseurService.soignerTousPokemons(dresseurId1);
    await DresseurService.soignerTousPokemons(dresseurId2);

    const dresseur1Soigne = await DresseurService.getById(dresseurId1);
    const dresseur2Soigne = await DresseurService.getById(dresseurId2);

    if (!dresseur1Soigne || !dresseur2Soigne) {
      throw new Error('Erreur lors du rechargement des dresseurs');
    }

    const pokemon1 = dresseur1Soigne.choisirPokemonAleatoire();
    const pokemon2 = dresseur2Soigne.choisirPokemonAleatoire();

    if (!pokemon1 || !pokemon2) {
      throw new Error('Un ou plusieurs dresseurs n\'ont pas de Pokémon');
    }

    const historique: string[] = [];
    let tour = 0;
    let gagnant: Dresseur | null = null;

    historique.push(`⚔️ Combat entre ${dresseur1Soigne.getNom()} (${pokemon1.getNom()}) et ${dresseur2Soigne.getNom()} (${pokemon2.getNom()})`);
    historique.push(`🔵 ${pokemon1.getNom()}: ${pokemon1.getLifePoint()}/${pokemon1.getLifePointMax()} PV`);
    historique.push(`🔴 ${pokemon2.getNom()}: ${pokemon2.getLifePoint()}/${pokemon2.getLifePointMax()} PV`);

    // Maximum 10 tours
    while (!pokemon1.estKO() && !pokemon2.estKO() && tour < 10) {
      tour++;
      
      if (!pokemon1.estKO()) {
        const resultat = pokemon1.attaquer(pokemon2);
        historique.push(`Tour ${tour}: ${resultat.message}`);
        if (pokemon2.estKO()) {
          historique.push(`💀 ${pokemon2.getNom()} est KO!`);
          gagnant = dresseur1Soigne;
          break;
        }
      }

      if (!pokemon2.estKO()) {
        const resultat = pokemon2.attaquer(pokemon1);
        historique.push(`Tour ${tour}: ${resultat.message}`);
        if (pokemon1.estKO()) {
          historique.push(`💀 ${pokemon1.getNom()} est KO!`);
          gagnant = dresseur2Soigne;
          break;
        }
      }
    }

    if (!gagnant) {
      if (pokemon1.estKO()) {
        gagnant = dresseur2Soigne;
      } else {
        gagnant = dresseur1Soigne;
      }
    }

    await DresseurService.gagnerExperience(gagnant.getId()!, 2);

    return {
      gagnant: gagnant.getNom(),
      pokemon1: pokemon1.getNom(),
      pokemon2: pokemon2.getNom(),
      pvFinal1: pokemon1.getLifePoint(),
      pvFinal2: pokemon2.getLifePoint(),
      tours: tour,
      historique,
    };
  }

  static async arene1(dresseurId1: number, dresseurId2: number): Promise<any> {
    let victoires1 = 0;
    let victoires2 = 0;
    const combats: any[] = [];

    for (let i = 1; i <= 100; i++) {
      try {
        const resultat = await this.defiAleatoire(dresseurId1, dresseurId2);
        combats.push({
          combat: i,
          gagnant: resultat.gagnant,
          tours: resultat.tours,
        });

        const d1 = await DresseurService.getById(dresseurId1);
        const d2 = await DresseurService.getById(dresseurId2);

        if (d1 && d2) {
          if (resultat.gagnant === d1.getNom()) {
            victoires1++;
          } else {
            victoires2++;
          }
        }
      } catch (error: any) {
        combats.push({
          combat: i,
          erreur: error.message,
        });
      }
    }

    const d1Final = await DresseurService.getById(dresseurId1);
    const d2Final = await DresseurService.getById(dresseurId2);

    if (!d1Final || !d2Final) {
      throw new Error('Erreur lors du rechargement des dresseurs');
    }

    // Gagnant = celui avec le plus haut niveau, ou expérience si égalité
    let gagnantFinal: Dresseur;
    if (d1Final.getLevel() > d2Final.getLevel()) {
      gagnantFinal = d1Final;
    } else if (d2Final.getLevel() > d1Final.getLevel()) {
      gagnantFinal = d2Final;
    } else {
      gagnantFinal = d1Final.getExperience() >= d2Final.getExperience() ? d1Final : d2Final;
    }

    return {
      gagnantFinal: gagnantFinal.getNom(),
      victoiresDresseur1: victoires1,
      victoiresDresseur2: victoires2,
      niveauFinalDresseur1: d1Final.getLevel(),
      experienceFinaleDresseur1: d1Final.getExperience(),
      niveauFinalDresseur2: d2Final.getLevel(),
      experienceFinaleDresseur2: d2Final.getExperience(),
      combats: combats.slice(0, 10),
      totalCombats: 100,
    };
  }

  // Sans soin avant, prend le pokemon avec le plus de PV
  static async defiDeterministe(dresseurId1: number, dresseurId2: number): Promise<any> {
    const dresseur1 = await DresseurService.getById(dresseurId1);
    const dresseur2 = await DresseurService.getById(dresseurId2);

    if (!dresseur1 || !dresseur2) {
      throw new Error('Un ou plusieurs dresseurs introuvables');
    }

    const pokemon1 = dresseur1.choisirPokemonPlusDePV();
    const pokemon2 = dresseur2.choisirPokemonPlusDePV();

    if (!pokemon1 || !pokemon2) {
      throw new Error('Un ou plusieurs dresseurs n\'ont pas de Pokémon');
    }

    const historique: string[] = [];
    let tour = 0;
    let gagnant: Dresseur | null = null;

    historique.push(`⚔️ Combat déterministe entre ${dresseur1.getNom()} (${pokemon1.getNom()}) et ${dresseur2.getNom()} (${pokemon2.getNom()})`);
    historique.push(`🔵 ${pokemon1.getNom()}: ${pokemon1.getLifePoint()}/${pokemon1.getLifePointMax()} PV`);
    historique.push(`🔴 ${pokemon2.getNom()}: ${pokemon2.getLifePoint()}/${pokemon2.getLifePointMax()} PV`);

    while (!pokemon1.estKO() && !pokemon2.estKO() && tour < 10) {
      tour++;
      
      if (!pokemon1.estKO()) {
        const resultat = pokemon1.attaquer(pokemon2);
        historique.push(`Tour ${tour}: ${resultat.message}`);
        if (pokemon2.estKO()) {
          historique.push(`💀 ${pokemon2.getNom()} est KO!`);
          gagnant = dresseur1;
          break;
        }
      }

      if (!pokemon2.estKO()) {
        const resultat = pokemon2.attaquer(pokemon1);
        historique.push(`Tour ${tour}: ${resultat.message}`);
        if (pokemon1.estKO()) {
          historique.push(`💀 ${pokemon1.getNom()} est KO!`);
          gagnant = dresseur2;
          break;
        }
      }
    }

    if (!gagnant) {
      if (pokemon1.estKO()) {
        gagnant = dresseur2;
      } else {
        gagnant = dresseur1;
      }
    }

    return {
      gagnant: gagnant.getNom(),
      pokemon1: pokemon1.getNom(),
      pokemon2: pokemon2.getNom(),
      pvFinal1: pokemon1.getLifePoint(),
      pvFinal2: pokemon2.getLifePoint(),
      tours: tour,
      historique,
    };
  }

  static async arene2(dresseurId1: number, dresseurId2: number): Promise<any> {
    let combatsEffectues = 0;
    const combats: any[] = [];

    for (let i = 1; i <= 100; i++) {
      try {
        const d1 = await DresseurService.getById(dresseurId1);
        const d2 = await DresseurService.getById(dresseurId2);

        if (!d1 || !d2) {
          throw new Error('Dresseur introuvable');
        }

        if (!d1.aDesPokemonsVivants()) {
          combats.push({
            combat: i,
            arret: `${d1.getNom()} n'a plus de Pokémon vivants`,
          });
          break;
        }

        if (!d2.aDesPokemonsVivants()) {
          combats.push({
            combat: i,
            arret: `${d2.getNom()} n'a plus de Pokémon vivants`,
          });
          break;
        }

        const resultat = await this.defiDeterministe(dresseurId1, dresseurId2);
        combats.push({
          combat: i,
          gagnant: resultat.gagnant,
          tours: resultat.tours,
        });

        combatsEffectues++;

        const d1Apres = await DresseurService.getById(dresseurId1);
        const d2Apres = await DresseurService.getById(dresseurId2);

        if (d1Apres && d2Apres) {
          if (!d1Apres.aDesPokemonsVivants() || !d2Apres.aDesPokemonsVivants()) {
            break;
          }
        }
      } catch (error: any) {
        combats.push({
          combat: i,
          erreur: error.message,
        });
        break;
      }
    }

    const d1Final = await DresseurService.getById(dresseurId1);
    const d2Final = await DresseurService.getById(dresseurId2);

    if (!d1Final || !d2Final) {
      throw new Error('Erreur lors du rechargement des dresseurs');
    }

    let gagnantFinal: string | null = null;
    if (!d1Final.aDesPokemonsVivants()) {
      gagnantFinal = d2Final.getNom();
    } else if (!d2Final.aDesPokemonsVivants()) {
      gagnantFinal = d1Final.getNom();
    } else {
      const victoires1 = combats.filter(c => c.gagnant === d1Final.getNom()).length;
      const victoires2 = combats.filter(c => c.gagnant === d2Final.getNom()).length;
      gagnantFinal = victoires1 >= victoires2 ? d1Final.getNom() : d2Final.getNom();
    }

    return {
      gagnantFinal,
      combatsEffectues,
      combats: combats.slice(0, 10),
      dresseur1PokemonsVivants: d1Final.getPokemons().filter(p => !p.estKO()).length,
      dresseur2PokemonsVivants: d2Final.getPokemons().filter(p => !p.estKO()).length,
    };
  }
}
