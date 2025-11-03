import { Pokemon } from './Pokemon';

export class Dresseur {
  private id?: number;
  private nom: string;
  private level: number = 1;
  private experience: number = 0;
  private pokemons: Pokemon[] = [];

  constructor(nom: string, id?: number, level: number = 1, experience: number = 0) {
    this.id = id;
    this.nom = nom;
    this.level = level;
    this.experience = experience;
  }

  getId(): number | undefined {
    return this.id;
  }

  getNom(): string {
    return this.nom;
  }

  getLevel(): number {
    return this.level;
  }

  getExperience(): number {
    return this.experience;
  }

  getPokemons(): Pokemon[] {
    return this.pokemons;
  }

  ajouterPokemon(pokemon: Pokemon): boolean {
    if (this.pokemons.some(p => p.getId() === pokemon.getId())) {
      return false;
    }

    this.pokemons.push(pokemon);
    return true;
  }

  retirerPokemon(pokemonId: number): boolean {
    const index = this.pokemons.findIndex(p => p.getId() === pokemonId);
    if (index !== -1) {
      this.pokemons.splice(index, 1);
      return true;
    }
    return false;
  }

  // Soigne tous les pokemons du dresseur
  soignerTousPokemons(): void {
    this.pokemons.forEach(pokemon => pokemon.seSoigner());
  }

  // Augmente le niveau quand exp >= 10
  gagnerExperience(exp: number): void {
    this.experience += exp;
    while (this.experience >= 10) {
      this.experience -= 10;
      this.level++;
    }
  }

  choisirPokemonAleatoire(): Pokemon | null {
    if (this.pokemons.length === 0) {
      return null;
    }
    const pokemonsVivants = this.pokemons.filter(p => !p.estKO());
    if (pokemonsVivants.length === 0) {
      return null;
    }
    return pokemonsVivants[Math.floor(Math.random() * pokemonsVivants.length)];
  }

  // Prend celui avec le plus de PV
  choisirPokemonPlusDePV(): Pokemon | null {
    if (this.pokemons.length === 0) {
      return null;
    }
    const pokemonsVivants = this.pokemons.filter(p => !p.estKO());
    if (pokemonsVivants.length === 0) {
      return null;
    }
    return pokemonsVivants.reduce((prev, current) => 
      (current.getLifePoint() > prev.getLifePoint()) ? current : prev
    );
  }

  aDesPokemonsVivants(): boolean {
    return this.pokemons.some(p => !p.estKO());
  }

  toJSON(): any {
    return {
      id: this.id,
      nom: this.nom,
      level: this.level,
      experience: this.experience,
      pokemons: this.pokemons.map(p => p.toJSON()),
    };
  }

  static fromDB(data: any, pokemons: Pokemon[] = []): Dresseur {
    const dresseur = new Dresseur(
      data.nom,
      data.id,
      data.level,
      data.experience
    );
    
    pokemons.forEach(pokemon => {
      dresseur.ajouterPokemon(pokemon);
    });

    return dresseur;
  }
}
