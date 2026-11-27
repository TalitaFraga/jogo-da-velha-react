# Jogo da Velha em React

Jogo da velha on-line em que você joga contra o computador. Toda a lógica do jogo, inclusive as jogadas do computador, roda no navegador. Não há back-end.

**Jogar:** https://talitafraga.github.io/jogo-da-velha-react/

Atividade 9 da Unidade II de Desenvolvimento Web.

## Como jogar

- Você joga com **X** e o computador com **O**.
- Clique em uma casa livre para jogar. O computador responde logo depois.
- Quem fizer três marcas seguidas (na linha, na coluna ou na diagonal) vence. Se o tabuleiro encher sem vencedor, a partida termina empatada ("deu velha").
- **Nova partida** começa outra rodada. Quem começa alterna a cada partida.
- **Zerar placar** zera as vitórias, derrotas e empates.

## Funcionalidades

- Três níveis de dificuldade:
  - **Fácil:** o computador faz a melhor jogada em 20% das vezes e joga ao acaso no resto.
  - **Médio:** faz a melhor jogada em 70% das vezes.
  - **Difícil:** sempre faz a melhor jogada. Nesse nível o computador não perde, e o melhor resultado possível é o empate.
- Placar com vitórias, derrotas e empates.
- As três casas da jogada vencedora ficam destacadas.
- O computador espera meio segundo antes de jogar, para a partida parecer mais natural.

## Como o computador escolhe a jogada

No nível Difícil, o computador usa o algoritmo **minimax**. Para cada casa livre, ele simula a partida até o fim, considerando todas as respostas possíveis dos dois jogadores:

- se o computador vence, a jogada ganha pontos positivos;
- se o jogador vence, a jogada ganha pontos negativos;
- se dá empate, a jogada vale zero.

O computador escolhe a jogada com a maior pontuação, supondo que você também vai sempre jogar da melhor forma. A pontuação leva em conta quantas jogadas faltam até o fim, então ele prefere vencer o mais rápido possível e, quando está perdendo, adiar a derrota. Quando várias jogadas têm a mesma pontuação, ele sorteia uma delas, para as partidas não ficarem sempre iguais.

## Tecnologias

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- GitHub Pages, com deploy automático pelo GitHub Actions

## Estrutura do projeto

```
src/
├── main.jsx              # ponto de entrada do React
├── App.jsx               # estado da partida, placar e vez do computador
├── styles.css            # estilos
├── logic/
│   └── jogo.js           # regras do jogo e minimax
└── components/
    ├── Tabuleiro.jsx     # grade 3x3
    ├── Casa.jsx          # cada casa do tabuleiro
    └── Placar.jsx        # placar de vitórias, derrotas e empates
```

## Como rodar localmente

É preciso ter o [Node.js](https://nodejs.org/) instalado.

```bash
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

Para gerar a versão final:

```bash
npm run build
npm run preview
```

## Deploy

Cada `git push` na branch `main` dispara o workflow em `.github/workflows/deploy.yml`. Ele faz o build e publica a pasta `dist` no GitHub Pages.
