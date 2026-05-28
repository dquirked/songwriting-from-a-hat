import { useState } from 'react';
import { hats } from '../data/hats';
import './SessionLog.css';

const hatMap = Object.fromEntries(hats.map((h) => [h.id, h]));

function timeAgo(timestamp) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return new Date(timestamp).toLocaleTimeString();
}

export function SessionLog({ log }) {
  const [expanded, setExpanded] = useState(false);

  if (log.length === 0) return null;

  return (
    <div className="session-log">
      <button
        className="session-log-toggle"
        onClick={() => setExpanded(!expanded)}
      >
        <span>
          Session Log ({log.length} draw{log.length !== 1 ? 's' : ''})
        </span>
        <span className={`toggle-arrow ${expanded ? 'open' : ''}`}>
          &#9662;
        </span>
      </button>

      {expanded && (
        <div className="session-log-entries">
          {log.map((entry) => (
            <div key={entry.id} className="log-entry">
              <div className="log-entry-header">
                <span className="log-entry-type">
                  {entry.type === 'full'
                    ? 'Full Draw'
                    : `${hatMap[entry.hatId]?.emoji} ${hatMap[entry.hatId]?.name}`}
                </span>
                <span className="log-entry-time">
                  {timeAgo(entry.timestamp)}
                </span>
              </div>
              <div className="log-entry-draws">
                {Object.entries(entry.draws).map(([hatId, slip]) => {
                  const hat = hatMap[hatId];
                  return (
                    <div
                      key={hatId}
                      className="log-draw"
                      style={{ '--hat-color': hat?.color }}
                    >
                      <span className="log-draw-emoji">{hat?.emoji}</span>
                      <span className="log-draw-slip">{slip}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
