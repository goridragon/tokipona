"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { awardActivity, localDay, parseProgress, summarizeProgress } from "./progress.mjs";
import "./progress.css";

const storageKey = "toki-pona-progress-v1";

function readHistory() {
  try {
    return parseProgress(window.localStorage.getItem(storageKey));
  } catch {
    return {};
  }
}

function saveHistory(history) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(history));
  } catch {
    // The hook still keeps progress in memory if storage is blocked or full.
  }
}

export function useProgress() {
  const [history, setHistory] = useState({});
  const [today, setToday] = useState(null);
  const current = useRef(null);
  const headingId = useId();

  useEffect(() => {
    setHistory(current.current ??= readHistory());
    let timer;
    function refreshDay() {
      window.clearTimeout(timer);
      const now = new Date();
      setToday(localDay(now));
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timer = window.setTimeout(refreshDay, midnight - now);
    }
    refreshDay();
    window.addEventListener("focus", refreshDay);
    document.addEventListener("visibilitychange", refreshDay);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", refreshDay);
      document.removeEventListener("visibilitychange", refreshDay);
    };
  }, []);

  const award = useCallback((id) => {
    const day = localDay(new Date());
    const previous = current.current ??= readHistory();
    const next = awardActivity(previous, id, day);
    setToday(day);
    if (next === previous) return;
    current.current = next;
    setHistory(next);
    saveHistory(next);
  }, []);

  const { xp, level, streak, todayCount } = summarizeProgress(history, today);
  const panel = <section className="toki-progress" aria-labelledby={headingId}>
    <h3 className="toki-progress-title" id={headingId}>Tu progreso</h3>
    <dl className="toki-progress-stats" aria-live="polite" aria-atomic="true">
      <div><dt>Experiencia</dt><dd>{xp} XP</dd></div>
      <div><dt>Nivel</dt><dd>{level}</dd></div>
      <div><dt>Racha</dt><dd>{streak} {streak === 1 ? "día" : "días"}</dd></div>
      <div><dt>Actividades de hoy</dt><dd>{todayCount}</dd></div>
    </dl>
    <p className="toki-progress-rule">Ganá 10 XP la primera vez que completes bien cada actividad en el día.
      Subí de nivel cada 50 XP y practicá todos los días para mantener tu racha.</p>
  </section>;

  return { award, panel };
}
