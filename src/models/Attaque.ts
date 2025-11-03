export class Attaque {
  private id?: number;
  private nom: string;
  private damage: number;
  private usageLimit: number;
  private usageCount: number = 0;

  constructor(nom: string, damage: number, usageLimit: number, id?: number, usageCount: number = 0) {
    this.id = id;
    this.nom = nom;
    this.damage = damage;
    this.usageLimit = usageLimit;
    this.usageCount = usageCount;
  }

  getId(): number | undefined {
    return this.id;
  }

  getNom(): string {
    return this.nom;
  }

  getDamage(): number {
    return this.damage;
  }

  getUsageLimit(): number {
    return this.usageLimit;
  }

  getUsageCount(): number {
    return this.usageCount;
  }

  peutEtreUtilisee(): boolean {
    return this.usageCount < this.usageLimit;
  }

  utiliser(): void {
    if (!this.peutEtreUtilisee()) {
      throw new Error(`L'attaque ${this.nom} a atteint sa limite d'utilisation (${this.usageLimit})`);
    }
    this.usageCount++;
  }

  reinitialiser(): void {
    this.usageCount = 0;
  }

  afficher(): string {
    return `${this.nom} - Dégâts: ${this.damage} - Utilisations: ${this.usageCount}/${this.usageLimit}`;
  }

  toJSON(): any {
    return {
      id: this.id,
      nom: this.nom,
      damage: this.damage,
      usageLimit: this.usageLimit,
      usageCount: this.usageCount,
    };
  }

  static fromDB(data: any): Attaque {
    return new Attaque(
      data.nom,
      data.damage,
      data.usage_limit,
      data.id,
      data.usage_count || 0
    );
  }
}
