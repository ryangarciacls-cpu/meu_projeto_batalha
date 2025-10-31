import { Personagem } from "./Personagem";

export class Priest extends Personagem {
  constructor(nome: string) {
    const vidaMax = Math.floor(Math.random() * 8000) + 1000;
    super(nome + " priest", 0, 0, 0, vidaMax);
  }

  atacar(): number {
    return 0;
  }

  aprimorarHabilidade(): void {
    throw new Error("Este personagem não pode executar esta ação");
  }

  regenerarVida(): void {
    this.vidaAtual += this.vidaMax * 0.1;
    if (this.vidaAtual > this.vidaMax) this.vidaAtual = this.vidaMax;
  }

  tentarConverter(): boolean {
    return Math.random() < 0.4;
  }
}
