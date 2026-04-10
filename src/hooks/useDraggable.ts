"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface Offset { x: number; y: number }

export function useDraggable(initial: Offset = { x: 0, y: 0 }) {
  const [offset, setOffset] = useState<Offset>(initial);
  const [isDragging, setIsDragging] = useState(false);
  const origin = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(null);

  const startMouse = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    origin.current = { mx: e.clientX, my: e.clientY, ox: offset.x, oy: offset.y };
    setIsDragging(true);
  }, [offset]);

  const startTouch = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    origin.current = { mx: t.clientX, my: t.clientY, ox: offset.x, oy: offset.y };
  }, [offset]);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!origin.current) return;
      setOffset({
        x: origin.current.ox + e.clientX - origin.current.mx,
        y: origin.current.oy + e.clientY - origin.current.my,
      });
    }
    function onUp() { origin.current = null; setIsDragging(false); }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, []);

  useEffect(() => {
    function onTouchMove(e: TouchEvent) {
      if (!origin.current) return;
      e.preventDefault();
      const t = e.touches[0];
      setOffset({
        x: origin.current.ox + t.clientX - origin.current.mx,
        y: origin.current.oy + t.clientY - origin.current.my,
      });
    }
    function onTouchEnd() { origin.current = null; }
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => { window.removeEventListener("touchmove", onTouchMove); window.removeEventListener("touchend", onTouchEnd); };
  }, []);

  const dialogStyle = {
    left: "50%",
    top: "50%",
    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
    cursor: isDragging ? "grabbing" : "default",
  };

  return { offset, isDragging, startMouse, startTouch, dialogStyle };
}
