import { useSession } from './hooks/useSession';
import { Header } from './components/Header';
import { DrawAllButton } from './components/DrawAllButton';
import { HatGrid } from './components/HatGrid';
import { CurrentDraw } from './components/CurrentDraw';
import { SessionLog } from './components/SessionLog';
import './App.css';

function App() {
  const {
    currentDraw,
    drawing,
    log,
    drawFromHat,
    drawAll,
    clearCurrentDraw,
    clearSession,
  } = useSession();

  const hasDrawn =
    Object.values(currentDraw).some(Boolean) || log.length > 0;

  return (
    <div className="app">
      <Header
        onClearDraw={clearCurrentDraw}
        onClearSession={clearSession}
        hasDrawn={hasDrawn}
      />
      <DrawAllButton drawing={drawing} onDrawAll={drawAll} />
      <HatGrid
        currentDraw={currentDraw}
        drawing={drawing}
        onDraw={drawFromHat}
      />
      <CurrentDraw currentDraw={currentDraw} />
      <SessionLog log={log} />
    </div>
  );
}

export default App;
