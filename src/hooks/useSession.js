import { useState, useEffect, useCallback, useRef } from 'react';
import { hats } from '../data/hats';

const STORAGE_KEY = 'sfah-session-log';
const DRAW_DURATION = 500;
const STAGGER_DELAY = 100;

function pickRandom(slips, exclude) {
  const pool = exclude ? slips.filter((s) => s !== exclude) : slips;
  return pool[Math.floor(Math.random() * pool.length)];
}

function loadLog() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const emptyDraw = Object.fromEntries(hats.map((h) => [h.id, null]));
const emptyDrawing = Object.fromEntries(hats.map((h) => [h.id, false]));

export function useSession() {
  const [currentDraw, setCurrentDraw] = useState({ ...emptyDraw });
  const [drawing, setDrawing] = useState({ ...emptyDrawing });
  const [log, setLog] = useState(loadLog);
  const lastDrawn = useRef({ ...emptyDraw });
  const drawingRef = useRef({ ...emptyDrawing });
  const timeouts = useRef([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
  }, [log]);

  useEffect(() => {
    return () => timeouts.current.forEach(clearTimeout);
  }, []);

  const drawFromHat = useCallback((hatId) => {
    if (drawingRef.current[hatId]) return;
    const hat = hats.find((h) => h.id === hatId);
    if (!hat) return;

    drawingRef.current[hatId] = true;
    setDrawing((prev) => ({ ...prev, [hatId]: true }));

    const tid = setTimeout(() => {
      const slip = pickRandom(hat.slips, lastDrawn.current[hatId]);
      lastDrawn.current[hatId] = slip;
      drawingRef.current[hatId] = false;

      setCurrentDraw((prev) => ({ ...prev, [hatId]: slip }));
      setDrawing((prev) => ({ ...prev, [hatId]: false }));

      setLog((prev) => [
        {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          type: 'single',
          hatId,
          draws: { [hatId]: slip },
        },
        ...prev,
      ]);
    }, DRAW_DURATION);

    timeouts.current.push(tid);
  }, []);

  const drawAll = useCallback(() => {
    const anyDrawing = Object.values(drawingRef.current).some(Boolean);
    if (anyDrawing) return;

    hats.forEach((h) => { drawingRef.current[h.id] = true; });
    setDrawing(Object.fromEntries(hats.map((h) => [h.id, true])));

    const results = {};

    hats.forEach((hat, i) => {
      const tid = setTimeout(() => {
        const slip = pickRandom(hat.slips, lastDrawn.current[hat.id]);
        lastDrawn.current[hat.id] = slip;
        drawingRef.current[hat.id] = false;
        results[hat.id] = slip;

        setCurrentDraw((prev) => ({ ...prev, [hat.id]: slip }));
        setDrawing((prev) => ({ ...prev, [hat.id]: false }));

        if (i === hats.length - 1) {
          setLog((prev) => [
            {
              id: crypto.randomUUID(),
              timestamp: Date.now(),
              type: 'full',
              draws: { ...results },
            },
            ...prev,
          ]);
        }
      }, DRAW_DURATION + i * STAGGER_DELAY);

      timeouts.current.push(tid);
    });
  }, []);

  const clearCurrentDraw = useCallback(() => {
    setCurrentDraw({ ...emptyDraw });
  }, []);

  const clearSession = useCallback(() => {
    setCurrentDraw({ ...emptyDraw });
    setDrawing({ ...emptyDrawing });
    setLog([]);
    lastDrawn.current = { ...emptyDraw };
    drawingRef.current = { ...emptyDrawing };
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    currentDraw,
    drawing,
    log,
    drawFromHat,
    drawAll,
    clearCurrentDraw,
    clearSession,
  };
}
