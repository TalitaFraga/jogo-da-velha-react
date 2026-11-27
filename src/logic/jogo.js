// Toda a lógica do jogo da velha roda no front-end.

export const JOGADOR = 'X';
export const COMPUTADOR = 'O';

const LINHAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
  [0, 4, 8], [2, 4, 6],            // diagonais
];

// Retorna { vencedor, linha } ou null
export function verificarVencedor(tabuleiro) {
  for (const [a, b, c] of LINHAS) {
    if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
      return { vencedor: tabuleiro[a], linha: [a, b, c] };
    }
  }
  return null;
}

export function tabuleiroCheio(tabuleiro) {
  return tabuleiro.every((casa) => casa !== null);
}

function casasLivres(tabuleiro) {
  return tabuleiro.reduce((livres, casa, i) => (casa === null ? [...livres, i] : livres), []);
}

// Minimax: o computador (O) maximiza, o jogador (X) minimiza.
// A profundidade faz o computador preferir vitórias rápidas e derrotas demoradas.
function minimax(tabuleiro, vezDoComputador, profundidade) {
  const resultado = verificarVencedor(tabuleiro);
  if (resultado?.vencedor === COMPUTADOR) return 10 - profundidade;
  if (resultado?.vencedor === JOGADOR) return profundidade - 10;
  if (tabuleiroCheio(tabuleiro)) return 0;

  const pontuacoes = casasLivres(tabuleiro).map((i) => {
    const copia = [...tabuleiro];
    copia[i] = vezDoComputador ? COMPUTADOR : JOGADOR;
    return minimax(copia, !vezDoComputador, profundidade + 1);
  });

  return vezDoComputador ? Math.max(...pontuacoes) : Math.min(...pontuacoes);
}

function jogadaAleatoria(tabuleiro) {
  const livres = casasLivres(tabuleiro);
  return livres[Math.floor(Math.random() * livres.length)];
}

function melhorJogada(tabuleiro) {
  let melhores = [];
  let melhorPontuacao = -Infinity;

  for (const i of casasLivres(tabuleiro)) {
    const copia = [...tabuleiro];
    copia[i] = COMPUTADOR;
    const pontuacao = minimax(copia, false, 1);
    if (pontuacao > melhorPontuacao) {
      melhorPontuacao = pontuacao;
      melhores = [i];
    } else if (pontuacao === melhorPontuacao) {
      melhores.push(i);
    }
  }
  // Sorteia entre jogadas igualmente boas para variar as partidas
  return melhores[Math.floor(Math.random() * melhores.length)];
}

// Chance de o computador fazer a jogada ótima em cada dificuldade
const CHANCE_OTIMA = { facil: 0.2, medio: 0.7, dificil: 1 };

export function jogadaDoComputador(tabuleiro, dificuldade) {
  return Math.random() < CHANCE_OTIMA[dificuldade]
    ? melhorJogada(tabuleiro)
    : jogadaAleatoria(tabuleiro);
}
