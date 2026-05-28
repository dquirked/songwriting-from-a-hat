import { useState, useEffect } from 'react';
import './SlipResult.css';

export function SlipResult({ hat, isDrawing, result }) {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    if (!isDrawing) {
      setDisplayText(result || '');
      return;
    }

    const interval = setInterval(() => {
      const idx = Math.floor(Math.random() * hat.slips.length);
      setDisplayText(hat.slips[idx]);
    }, 80);

    return () => clearInterval(interval);
  }, [isDrawing, result, hat.slips]);

  if (!isDrawing && !result) return null;

  return (
    <div
      className={`slip-result ${isDrawing ? 'shuffling' : 'visible'}`}
      style={{ '--hat-color': hat.color }}
    >
      {displayText}
    </div>
  );
}
