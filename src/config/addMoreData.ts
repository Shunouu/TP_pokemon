import { query } from './database';

async function addMoreData() {
  try {
    console.log('Ajout de plus de données initiales...');

    const dresseurs = [
      { nom: 'Régis' },
      { nom: 'Morgane' },
      { nom: 'Auguste' },
      { nom: 'Lula' },
      { nom: 'Ardoise' },
    ];

    for (const dresseur of dresseurs) {
      await query(
        `INSERT INTO dresseurs (nom, level, experience) 
         VALUES ($1, 1, 0) 
         ON CONFLICT (nom) DO NOTHING`,
        [dresseur.nom]
      );
    }
    console.log('Dresseurs ajoutés');

    const pokemons = [
      { nom: 'Salamèche', life_point: 39 },
      { nom: 'Reptincel', life_point: 58 },
      { nom: 'Dracaufeu', life_point: 78 },
      { nom: 'Herbizarre', life_point: 60 },
      { nom: 'Florizarre', life_point: 80 },
      { nom: 'Carabaffe', life_point: 59 },
      { nom: 'Tortank', life_point: 79 },
      { nom: 'Roucool', life_point: 40 },
      { nom: 'Roucoups', life_point: 63 },
      { nom: 'Roucarnage', life_point: 83 },
      { nom: 'Rattatac', life_point: 55 },
      { nom: 'Miaouss', life_point: 40 },
      { nom: 'Ectoplasma', life_point: 60 },
      { nom: 'Ronflex', life_point: 160 },
      { nom: 'Mewtwo', life_point: 106 },
    ];

    for (const pokemon of pokemons) {
      await query(
        `INSERT INTO pokemons (nom, life_point, life_point_max) 
         VALUES ($1, $2, $2) 
         ON CONFLICT DO NOTHING`,
        [pokemon.nom, pokemon.life_point]
      );
    }
    console.log('Pokémon ajoutés');

    const attaques = [
      { nom: 'Griffe', damage: 40, usage_limit: 35 },
      { nom: 'Fouet Lianes', damage: 45, usage_limit: 25 },
      { nom: 'Hydrocanon', damage: 120, usage_limit: 5 },
      { nom: 'Lance-Soleil', damage: 120, usage_limit: 5 },
      { nom: 'Tonnerre', damage: 90, usage_limit: 10 },
      { nom: 'Poing Éclair', damage: 75, usage_limit: 15 },
      { nom: 'Laser Glace', damage: 90, usage_limit: 10 },
      { nom: 'Psyko', damage: 90, usage_limit: 10 },
      { nom: 'Tranch\'Herbe', damage: 55, usage_limit: 25 },
      { nom: 'Pistolet à O', damage: 40, usage_limit: 25 },
    ];

    for (const attaque of attaques) {
      await query(
        `INSERT INTO attaques (nom, damage, usage_limit) 
         VALUES ($1, $2, $3) 
         ON CONFLICT (nom) DO NOTHING`,
        [attaque.nom, attaque.damage, attaque.usage_limit]
      );
    }
    console.log('Attaques ajoutées');

    console.log('Données supplémentaires ajoutées avec succès!');
    process.exit(0);
  } catch (error) {
    console.error('Erreur lors de l\'ajout des données:', error);
    process.exit(1);
  }
}

addMoreData();
