import { useEffect, useState } from 'react';
import Tabuleiro from './components/Tabuleiro.jsx';
import Placar from './components/Placar.jsx';
import {
  JOGADOR,
  COMPUTADOR,
  verificarVencedor,
  tabuleiroCheio,
  jogadaDoComputador,
} from './logic/jogo.js';

const TABULEIRO_VAZIO = Array(9).fill(null);

export default function App() {
  const [casas, setCasas] = useState(TABULEIRO_VAZIO);
  const [vez, setVez] = useState(JOGADOR);
  const [quemComeca, setQuemComeca] = useState(JOGADOR);
  const [dificuldade, setDificuldade] = useState('dificil');
  const [placar, setPlacar] = useState({ jogador: 0, computador: 0, empates: 0 });

  const resultado = verificarVencedor(casas);
  const empate = !resultado && tabuleiroCheio(casas);
  const fimDeJogo = Boolean(resultado) || empate;

  // Atualiza o placar quando a partida termina
  useEffect(() => {
    if (resultado?.vencedor === JOGADOR) {
      setPlacar((p) => ({ ...p, jogador: p.jogador + 1 }));
    } else if (resultado?.vencedor === COMPUTADOR) {
      setPlacar((p) => ({ ...p, computador: p.computador + 1 }));
    } else if (empate) {
      setPlacar((p) => ({ ...p, empates: p.empates + 1 }));
    }
  }, [fimDeJogo]); // eslint-disable-line react-hooks/exhaustive-deps

  // Jogada do computador, com um pequeno atraso para parecer natural
  useEffect(() => {
    if (vez !== COMPUTADOR || fimDeJogo) return;
    const timer = setTimeout(() => {
      const i = jogadaDoComputador(casas, dificuldade);
      setCasas((atual) => atual.map((c, idx) => (idx === i ? COMPUTADOR : c)));
      setVez(JOGADOR);
    }, 500);
    return () => clearTimeout(timer);
  }, [vez, casas, fimDeJogo, dificuldade]);

  function jogar(i) {
    if (vez !== JOGADOR || fimDeJogo || casas[i]) return;
    setCasas(casas.map((c, idx) => (idx === i ? JOGADOR : c)));
    setVez(COMPUTADOR);
  }

  function novaPartida() {
    // Alterna quem começa a cada partida
    const proximo = quemComeca === JOGADOR ? COMPUTADOR : JOGADOR;
    setQuemComeca(proximo);
    setCasas(TABULEIRO_VAZIO);
    setVez(proximo);
  }

  function zerarPlacar() {
    setPlacar({ jogador: 0, computador: 0, empates: 0 });
    setQuemComeca(JOGADOR);
    setCasas(TABULEIRO_VAZIO);
    setVez(JOGADOR);
  }

  let status;
  if (resultado?.vencedor === JOGADOR) status = '🎉 Você venceu!';
  else if (resultado?.vencedor === COMPUTADOR) status = '🤖 O computador venceu!';
  else if (empate) status = '🤝 Deu velha! Empate.';
  else if (vez === JOGADOR) status = 'Sua vez (X)';
  else status = 'Computador pensando...';

  return (
    <main className="app">
      <h1>Jogo da Velha</h1>
      <p className="subtitulo">Você contra o computador</p>

      <Placar placar={placar} />

      <label className="dificuldade">
        Dificuldade:
        <select value={dificuldade} onChange={(e) => setDificuldade(e.target.value)}>
          <option value="facil">Fácil</option>
          <option value="medio">Médio</option>
          <option value="dificil">Difícil (imbatível)</option>
        </select>
      </label>

      <p className={`status ${fimDeJogo ? 'status--fim' : ''}`}>{status}</p>

      <Tabuleiro
        casas={casas}
        linhaVencedora={resultado?.linha}
        bloqueado={vez !== JOGADOR || fimDeJogo}
        onJogar={jogar}
      />

      <div className="acoes">
        <button className="botao" onClick={novaPartida}>Nova partida</button>
        <button className="botao botao--secundario" onClick={zerarPlacar}>Zerar placar</button>
      </div>
    </main>
  );
}
