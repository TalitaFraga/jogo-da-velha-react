export default function Casa({ valor, onClick, destaque, desabilitada }) {
  return (
    <button
      className={`casa ${valor ? `casa--${valor.toLowerCase()}` : ''} ${destaque ? 'casa--vencedora' : ''}`}
      onClick={onClick}
      disabled={desabilitada || valor !== null}
      aria-label={valor ? `Casa marcada com ${valor}` : 'Casa vazia'}
    >
      {valor}
    </button>
  );
}
