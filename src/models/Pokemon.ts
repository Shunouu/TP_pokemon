import { Attaque } from './Attaque';

export class Pokemon {
  private id?: number;
  private nom: string;
  private lifePoint: number;
  private lifePointMax: number;
  private attaques: Attaque[] = [];

  constructor(nom: string, lifePoint: number, id?: number, lifePointMax?: number) {
    this.id = id;
    this.nom = nom;
    this.lifePoint = lifePoint;
    this.lifePointMax = lifePointMax || lifePoint;
  }

  getId(): number | undefined {
    return this.id;
  }

  getNom(): string {
    return this.nom;
  }

  getLifePoint(): number {
    return this.lifePoint;
  }

  getLifePointMax(): number {
    return this.lifePointMax;
  }

  getAttaques(): Attaque[] {
    return this.attaques;
  }

  // Max 4 attaques par pokemon
  apprendreAttaque(attaque: Attaque): boolean {
    if (this.attaques.length >= 4) {
      return false;
    }

    // Pas de doublon
    if (this.attaques.some(a => a.getId() === attaque.getId())) {
      return false;
    }

    this.attaques.push(attaque);
    return true;
  }

  retirerAttaque(attaqueId: number): boolean {
    const index = this.attaques.findIndex(a => a.getId() === attaqueId);
    if (index !== -1) {
      this.attaques.splice(index, 1);
      return true;
    }
    return false;
  }

  // Remet les PV au max et réinitialise les attaques
  seSoigner(): void {
    this.lifePoint = this.lifePointMax;
    this.attaques.forEach(attaque => attaque.reinitialiser());
  }

  recevoirDegats(degats: number): void {
    this.lifePoint = Math.max(0, this.lifePoint - degats);
  }

  estKO(): boolean {
    return this.lifePoint <= 0;
  }

  getAttaquesDisponibles(): Attaque[] {
    return this.attaques.filter(attaque => attaque.peutEtreUtilisee());
  }

  // Attaque aléatoire sur un autre pokemon
  attaquer(cible: Pokemon): { succes: boolean; degats?: number; message: string } {
    const attaquesDisponibles = this.getAttaquesDisponibles();
    
    if (attaquesDisponibles.length === 0) {
      return {
        succes: false,
        message: `${this.nom} n'a plus d'attaques disponibles!`,
      };
    }

    const attaque = attaquesDisponibles[Math.floor(Math.random() * attaquesDisponibles.length)];
    
    try {
      attaque.utiliser();
      const degats = attaque.getDamage();
      cible.recevoirDegats(degats);

      return {
        succes: true,
        degats,
        message: `${this.nom} utilise ${attaque.getNom()} et inflige ${degats} dégâts à ${cible.getNom()}!`,
      };
    } catch (error: any) {
      return {
        succes: false,
        message: error.message,
      };
    }
  }

  toJSON(): any {
    return {
      id: this.id,
      nom: this.nom,
      lifePoint: this.lifePoint,
      lifePointMax: this.lifePointMax,
      attaques: this.attaques.map(a => a.toJSON()),
    };
  }

  static fromDB(data: any, attaques: Attaque[] = []): Pokemon {
    const pokemon = new Pokemon(
      data.nom,
      data.life_point,
      data.id,
      data.life_point_max
    );
    
    attaques.forEach(attaque => {
      pokemon.apprendreAttaque(attaque);
    });

    return pokemon;
  }
}
