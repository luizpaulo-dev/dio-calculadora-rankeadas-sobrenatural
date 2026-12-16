/**
 * Calculadora de Partidas Rankeadas — tema sobrenatural
 *
 * Desafio de lógica de programação da DIO em JavaScript.
 * Calcula o saldo de vitórias de cada personagem e classifica o nível
 * correspondente usando funções, parâmetros, retorno e estruturas de decisão.
 */

const personagens = [
  { nome: "Marcel Gerard", vitorias: 130, derrotas: 8 },
  { nome: "Freya Mikaelson", vitorias: 118, derrotas: 10 },
  { nome: "Vincent Griffith", vitorias: 105, derrotas: 12 },
  { nome: "Niklaus Mikaelson", vitorias: 98, derrotas: 9 },
  { nome: "Elijah Mikaelson", vitorias: 88, derrotas: 11 },
  { nome: "Rebekah Mikaelson", vitorias: 74, derrotas: 14 },
  { nome: "Hayley Marshall", vitorias: 42, derrotas: 10 },
  { nome: "Jackson Kenner", vitorias: 18, derrotas: 7 },
  { nome: "Tyler Lockwood", vitorias: 9, derrotas: 4 },
  { nome: "Matt Donovan", vitorias: 6, derrotas: 5 },
];

function calcularSaldoRankeadas(vitorias, derrotas) {
  return vitorias - derrotas;
}

function definirNivelRankeada(saldoVitorias) {
  if (saldoVitorias <= 10) return "Ferro";
  if (saldoVitorias <= 20) return "Bronze";
  if (saldoVitorias <= 50) return "Prata";
  if (saldoVitorias <= 80) return "Ouro";
  if (saldoVitorias <= 90) return "Diamante";
  if (saldoVitorias <= 100) return "Lendário";
  return "Imortal";
}

for (const personagem of personagens) {
  const saldoVitorias = calcularSaldoRankeadas(
    personagem.vitorias,
    personagem.derrotas,
  );
  const nivel = definirNivelRankeada(saldoVitorias);

  console.log(
    `${personagem.nome} -> O Herói tem de saldo de ${saldoVitorias} e está no nível de ${nivel}`,
  );
}
