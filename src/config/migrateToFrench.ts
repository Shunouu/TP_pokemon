import { query } from './database';

async function migrateToFrench() {
  try {
    console.log('Migration vers les noms français...');

    const checkFrench = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('dresseurs', 'attaques', 'dresseur_pokemons', 'pokemon_attaques')
    `);

    if (checkFrench.rows.length > 0) {
      console.log('Les tables en français existent déjà. Migration non nécessaire.');
      process.exit(0);
    }

    await query(`ALTER TABLE pokemons RENAME COLUMN name TO nom`);
    await query(`ALTER TABLE pokemons RENAME COLUMN max_life_point TO life_point_max`);
    console.log('Colonnes de pokemons renommées');

    await query(`ALTER TABLE attacks RENAME TO attaques`);
    await query(`ALTER TABLE attaques RENAME COLUMN name TO nom`);
    console.log('Table attacks renommée en attaques');

    await query(`ALTER TABLE trainers RENAME TO dresseurs`);
    await query(`ALTER TABLE dresseurs RENAME COLUMN name TO nom`);
    console.log('Table trainers renommée en dresseurs');

    await query(`ALTER TABLE pokemon_attacks RENAME TO pokemon_attaques`);
    await query(`ALTER TABLE pokemon_attaques RENAME COLUMN attack_id TO attaque_id`);
    console.log('Table pokemon_attacks renommée en pokemon_attaques');

    await query(`ALTER TABLE trainer_pokemons RENAME TO dresseur_pokemons`);
    await query(`ALTER TABLE dresseur_pokemons RENAME COLUMN trainer_id TO dresseur_id`);
    console.log('Table trainer_pokemons renommée en dresseur_pokemons');

    await query(`ALTER TABLE pokemon_attaques DROP CONSTRAINT IF EXISTS pokemon_attacks_attack_id_fkey`);
    await query(`ALTER TABLE dresseur_pokemons DROP CONSTRAINT IF EXISTS trainer_pokemons_trainer_id_fkey`);
    
    await query(`
      ALTER TABLE pokemon_attaques 
      ADD CONSTRAINT pokemon_attaques_attaque_id_fkey 
      FOREIGN KEY (attaque_id) REFERENCES attaques(id) ON DELETE CASCADE
    `);
    
    await query(`
      ALTER TABLE dresseur_pokemons 
      ADD CONSTRAINT dresseur_pokemons_dresseur_id_fkey 
      FOREIGN KEY (dresseur_id) REFERENCES dresseurs(id) ON DELETE CASCADE
    `);
    console.log('Contraintes de clés étrangères mises à jour');

    await query(`ALTER INDEX IF EXISTS trainers_name_key RENAME TO dresseurs_nom_key`);
    await query(`ALTER INDEX IF EXISTS attacks_name_key RENAME TO attaques_nom_key`);
    console.log('Index renommés');

    console.log('Migration terminée avec succès!');
    process.exit(0);
  } catch (error: any) {
    console.error('Erreur lors de la migration:', error.message);
    console.error(error);
    process.exit(1);
  }
}

migrateToFrench();
