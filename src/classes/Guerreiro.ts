import { Personagem } from "./Personagem";

export class Guerreiro extends Personagem {
  constructor(nome: string) {
    const forca = Math.floor(Math.random() * 1000) + 1;
    const vidaMax = Math.floor(Math.random() * 40000) + 1;
    const poderAtaque = forca * 10;
    super(nome + " warrior", forca, 0, poderAtaque, vidaMax);
  }

  atacar(): number {
    const dano = Math.floor(this.forca * 10 * (0.8 + Math.random() * 0.4)); 
    console.log(`${this.nome} golpeia com a espada causando ${dano} de dano!`);
    return dano;
  }

  aprimorarHabilidade(): void {
    this.forca += this.forca * 0.1;
    this.poderAtaque = this.forca * 10;
  }

  regenerarVida(): void {
    this.vidaAtual += this.vidaMax * 0.05;
    if (this.vidaAtual > this.vidaMax) this.vidaAtual = this.vidaMax;
  }
}
