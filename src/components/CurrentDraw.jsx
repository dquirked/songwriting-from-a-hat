import { hats } from '../data/hats';
import './CurrentDraw.css';

export function CurrentDraw({ currentDraw }) {
  const hasAny = Object.values(currentDraw).some(Boolean);
  if (!hasAny) return null;

  return (
    <div className="current-draw">
      <h2 className="current-draw-title">Current Draw</h2>
      <div className="current-draw-list">
        {hats.map((hat) => (
          <div
            key={hat.id}
            className={`current-draw-item ${currentDraw[hat.id] ? 'filled' : ''}`}
            style={{ '--hat-color': hat.color }}
          >
            <span className="current-draw-hat">
              {hat.emoji} {hat.name}
            </span>
            <span className="current-draw-slip">
              {currentDraw[hat.id] || '---'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
