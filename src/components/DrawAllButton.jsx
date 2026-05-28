import { hats } from '../data/hats';
import './DrawAllButton.css';

export function DrawAllButton({ drawing, onDrawAll }) {
  const anyDrawing = Object.values(drawing).some(Boolean);

  return (
    <button
      className={`draw-all-btn ${anyDrawing ? 'is-drawing' : ''}`}
      onClick={onDrawAll}
      disabled={anyDrawing}
    >
      <span className="draw-all-emojis">
        {hats.map((h) => (
          <span key={h.id}>{h.emoji}</span>
        ))}
      </span>
      <span>{anyDrawing ? 'Drawing...' : 'Draw All'}</span>
    </button>
  );
}
