import { useCallback, useEffect, useRef, useState } from 'react';
import { useGame } from '../hooks/useGame';

/** True when the user asked for reduced motion (setting or OS preference). */
export function useReducedMotion(): boolean {
  const { settings } = useGame();
  const [os, setOs] = useState(() => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const m = matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setOs(m.matches);
    m.addEventListener?.('change', on);
    return () => m.removeEventListener?.('change', on);
  }, []);
  return settings.reducedMotion || os;
}

/**
 * Prevents double actions: after `run` is called, `busy` stays true until `key` changes
 * (e.g. the game phase), or a safety timeout elapses.
 */
export function useActionLock(key: unknown, timeoutMs = 1500) {
  const [busy, setBusy] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => { setBusy(false); window.clearTimeout(timer.current); }, [key]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const run = useCallback((fn: () => void) => {
    if (busy) return;
    setBusy(true);
    timer.current = window.setTimeout(() => setBusy(false), timeoutMs);
    fn();
  }, [busy, timeoutMs]);
  return { busy, run };
}

/** Briefly true after `value` changes (used for the autosave indicator). */
export function usePulse(value: unknown, ms = 1800): boolean {
  const [on, setOn] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (value == null) return;
    setOn(true);
    const id = window.setTimeout(() => setOn(false), ms);
    return () => window.clearTimeout(id);
  }, [value, ms]);
  return on;
}
