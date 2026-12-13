// ============================================================================
// Calculadora de Partidas Rankeadas (TVD & The Originals)
// Desafio 2 de lógica de programação em JavaScript (DIO)
// Nota de organização: Este código utiliza indentação (recuo de 2 espaços por
// nível de bloco) para deixar clara a hierarquia de funções, laços e decisões.
// ============================================================================

// Lista (array) com todos os personagens do desafio anterior e seus placares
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
  { nome: "Matt Donovan", vitorias: 6, derrotas: 5 }
];

// Função que recebe vitórias e derrotas como parâmetros e retorna o saldo
function calcularSaldoRankeadas(vitorias, derrotas) {
  // Calcula o saldo de partidas rankeadas (vitórias menos derrotas)
  const saldo = vitorias - derrotas;
  // Retorna o resultado calculado para quem chamou a função
  return saldo;
}

// Função que recebe o saldo de vitórias e retorna o nível correspondente
function definirNivelRankeada(saldoVitorias) {
  // Variável local que armazenará o nome do nível
  let nivel = "";

  // Estruturas de decisão com operadores de comparação e lógicos
  if (saldoVitorias < 10) {
    nivel = "Ferro";
  } else if (saldoVitorias >= 11 && saldoVitorias <= 20) {
    nivel = "Bronze";
  } else if (saldoVitorias >= 21 && saldoVitorias <= 50) {
    nivel = "Prata";
  } else if (saldoVitorias >= 51 && saldoVitorias <= 80) {
    nivel = "Ouro";
  } else if (saldoVitorias >= 81 && saldoVitorias <= 90) {
    nivel = "Diamante";
  } else if (saldoVitorias >= 91 && saldoVitorias <= 100) {
    nivel = "Lendário";
  } else if (saldoVitorias >= 101) {
    nivel = "Imortal";
  } else {
    // Caso o saldo fique exatamente em 10 (entre 10 e 11)
    nivel = "Ferro";
  }

  // Retorna o nível definido
  return nivel;
}

// Laço de repetição 'for': percorre toda a lista de personagens
for (let i = 0; i < personagens.length; i++) {
  // Variáveis com os dados do personagem atual
  const nomePersonagem = personagens[i].nome;
  const vitorias = personagens[i].vitorias;
  const derrotas = personagens[i].derrotas;

  // Guarda na variável o retorno da função de cálculo de saldo
  const saldoVitorias = calcularSaldoRankeadas(vitorias, derrotas);

  // Guarda na variável o retorno da função que define o nível
  const nivel = definirNivelRankeada(saldoVitorias);

  // Exibe a mensagem final no console com indentação clara
  console.log(
    `${nomePersonagem} -> O Herói tem de saldo de **${saldoVitorias}** está no nível de **${nivel}**`
  );
}