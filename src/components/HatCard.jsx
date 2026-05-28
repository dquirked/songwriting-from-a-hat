import { SlipResult } from './SlipResult';
import './HatCard.css';

export function HatCard({ hat, result, isDrawing, onDraw }) {
  const stateClass = isDrawing
    ? 'is-drawing'
    : result
      ? 'has-result'
      : '';

  return (
    <button
      className={`hat-card ${stateClass}`}
      style={{ '--hat-color': hat.color }}
      onClick={() => onDraw(hat.id)}
      aria-busy={isDrawing}
    >
      <span className="hat-emoji">{hat.emoji}</span>
      <span className="hat-name">{hat.name}</span>
      <SlipResult hat={hat} isDrawing={isDrawing} result={result} />
      {!isDrawing && !result && (
        <span className="hat-prompt">Tap to draw</span>
      )}
    </button>
  );
}
