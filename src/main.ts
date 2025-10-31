import * as readline from "readline";
import { Guerreiro } from "./classes/Guerreiro";
import { Priest } from "./classes/Priest";
import { Personagem } from "./classes/Personagem";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function esperarEnter(): Promise<void> {
  return new Promise(resolve => rl.question("\nPressione ENTER para o próximo round...", () => resolve()));
}


function getTituloIntro(personagem: Personagem, tipo: number = 1): string {
  if (personagem instanceof Priest) return `O Místico ${personagem.nome}`;
  if (tipo === 1) return `O Triunfante ${personagem.nome}`;
  return `O Bravo ${personagem.nome}`;
}


function getNome(personagem: Personagem): string {
  return personagem.nome;
}

async function batalha(p1: Personagem, p2: Personagem, prefixoP1: number, prefixoP2: number) {
  console.log("Senhoras e Senhores, hoje haverá um confronto de gigantes!");
  console.log(`${getTituloIntro(p1, prefixoP1)} vs ${getTituloIntro(p2, prefixoP2)}\n`);

  let round = 1;
  while (p1.estaVivo() && p2.estaVivo()) {
    console.log(`ROUND ${round}`);

    if (p1 instanceof Priest) {
      console.log(`${getNome(p1)} tentou lançar seu poder místico em ${getNome(p2)}...`);
      if (p1.tentarConverter()) {
        p2.vidaAtual = 0;
        console.log(`${getNome(p1)} converteu ${getNome(p2)}!`);
      } else {
        console.log(`${getNome(p1)} falhou na conversão`);
      }
    } else {
      console.log(`${getNome(p1)} tentou atacar ${getNome(p2)}...`);
      const dano = p1.atacar();
      p2.receberDano(dano);
    }

    if (!p2.estaVivo()) break;

    if (p2 instanceof Priest) {
      console.log(`${getNome(p2)} tentou lançar seu poder místico em ${getNome(p1)}...`);
      if (p2.tentarConverter()) {
        p1.vidaAtual = 0;
        console.log(`${getNome(p2)} converteu ${getNome(p1)}!`);
      } else {
        console.log(`${getNome(p2)} falhou na conversão`);
      }
    } else {
      console.log(`${getNome(p2)} tentou atacar ${getNome(p1)}...`);
      const dano = p2.atacar();
      p1.receberDano(dano);
    }

    console.log(`${getNome(p1)} vida: (${p1.vidaAtual}/${p1.vidaMax}) | ${getNome(p2)} vida: (${p2.vidaAtual}/${p2.vidaMax})`);
    const vivos = [p1, p2].filter(p => p.estaVivo()).length;
    console.log(`${vivos} personagens estão vivos\n`);

    round++;
    await esperarEnter();
  }

  const vencedor = p1.estaVivo() ? getNome(p1) : getNome(p2);
  console.log(`O vencedor é ${vencedor}`);
  rl.close();
}


const personagens: Personagem[] = [
  new Guerreiro("Einar"),
  new Guerreiro("Bjorn"),
  new Priest("Inocêncio III")
];

let p1 = personagens[Math.floor(Math.random() * personagens.length)];
let p2 = personagens[Math.floor(Math.random() * personagens.length)];
while (p1 === p2) p2 = personagens[Math.floor(Math.random() * personagens.length)];


let prefixoP1 = 1; 
let prefixoP2 = 1; 
if (p1 instanceof Guerreiro && p2 instanceof Guerreiro) {
  prefixoP2 = 2; 
}

batalha(p1, p2, prefixoP1, prefixoP2);
