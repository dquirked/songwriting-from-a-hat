import { hats } from '../data/hats';
import { HatCard } from './HatCard';
import './HatGrid.css';

export function HatGrid({ currentDraw, drawing, onDraw }) {
  return (
    <div className="hat-grid">
      {hats.map((hat) => (
        <HatCard
          key={hat.id}
          hat={hat}
          result={currentDraw[hat.id]}
          isDrawing={drawing[hat.id]}
          onDraw={onDraw}
        />
      ))}
    </div>
  );
}
