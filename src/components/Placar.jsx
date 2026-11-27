export default function Placar({ placar }) {
  return (
    <div className="placar">
      <div className="placar__item placar__item--x">
        <span>Você (X)</span>
        <strong>{placar.jogador}</strong>
      </div>
      <div className="placar__item">
        <span>Empates</span>
        <strong>{placar.empates}</strong>
      </div>
      <div className="placar__item placar__item--o">
        <span>Computador (O)</span>
        <strong>{placar.computador}</strong>
      </div>
    </div>
  );
}
