export abstract class Personagem {
  nome: string;
  forca: number;
  habilidadeMental: number;
  poderAtaque: number;
  vidaAtual: number;
  vidaMax: number;

  constructor(
    nome: string,
    forca: number,
    habilidadeMental: number,
    poderAtaque: number,
    vidaMax: number
  ) {
    this.nome = nome;
    this.forca = forca;
    this.habilidadeMental = habilidadeMental;
    this.poderAtaque = poderAtaque;
    this.vidaMax = vidaMax;
    this.vidaAtual = vidaMax;
  }

  abstract atacar(): number;

  receberDano(dano: number): void {
    this.vidaAtual -= dano;
    if (this.vidaAtual < 0) this.vidaAtual = 0;
  }

  estaVivo(): boolean {
    return this.vidaAtual > 0;
  }
}
