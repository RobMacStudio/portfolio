"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pick } from "@/lib/flavor-texts";

export interface FlavorTextState {
  text: string;
  glitching: boolean;
}

interface Options {
  /** Min ms before next refresh. Default 30 000 (30 s). */
  minMs?: number;
  /** Max ms before next refresh. Default 300 000 (5 min). */
  maxMs?: number;
  /** Duration of glitch animation in ms. Default 350. */
  glitchMs?: number;
  /** If provided, fires when this item re-rolls (used for footer sync). */
  onReroll?: () => void;
}

export function useFlavorText(pool: string[], opts: Options = {}): FlavorTextState {
  const { minMs = 30_000, maxMs = 300_000, glitchMs = 350, onReroll } = opts;

  const [text, setText] = useState<string>(() => pick(pool));
  const [glitching, setGlitching] = useState(false);
  const onRerollRef = useRef(onReroll);
  useEffect(() => { onRerollRef.current = onReroll; }, [onReroll]);

  const scheduleNext = useCallback(() => {
    const delay = minMs + Math.random() * (maxMs - minMs);
    return setTimeout(() => {
      setGlitching(true);
      onRerollRef.current?.();
      setTimeout(() => {
        setText(pick(pool));
        setGlitching(false);
      }, glitchMs);
    }, delay);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minMs, maxMs, glitchMs]);

  useEffect(() => {
    let id = scheduleNext();
    // Re-schedule after each glitch
    const interval = setInterval(() => {
      clearTimeout(id);
      id = scheduleNext();
    }, maxMs + glitchMs + 100);
    return () => { clearTimeout(id); clearInterval(interval); };
  }, [scheduleNext, maxMs, glitchMs]);

  return { text, glitching };
}
