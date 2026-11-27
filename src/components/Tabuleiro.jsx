import Casa from './Casa.jsx';

export default function Tabuleiro({ casas, linhaVencedora, bloqueado, onJogar }) {
  return (
    <div className="tabuleiro">
      {casas.map((valor, i) => (
        <Casa
          key={i}
          valor={valor}
          destaque={linhaVencedora?.includes(i)}
          desabilitada={bloqueado}
          onClick={() => onJogar(i)}
        />
      ))}
    </div>
  );
}
