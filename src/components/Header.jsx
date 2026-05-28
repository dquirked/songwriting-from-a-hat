import './Header.css';

export function Header({ onClearDraw, onClearSession, hasDrawn }) {
  return (
    <header className="header">
      <div className="header-title">
        <h1>Songwriting from a Hat</h1>
        <p className="header-tagline">Draw constraints. Get unstuck. Write.</p>
      </div>
      {hasDrawn && (
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={onClearDraw}>
            Clear Draw
          </button>
          <button
            className="btn btn-ghost btn-danger"
            onClick={() => {
              if (window.confirm('Clear all session history?')) onClearSession();
            }}
          >
            New Session
          </button>
        </div>
      )}
    </header>
  );
}
