"use client";

import { useEffect, useRef } from "react";

const CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*[]{}|<>?/\\~^";

const CHAR_SIZE = 14;
// Higher = slower: draw every Nth requestAnimationFrame tick
const FRAME_SKIP = 8;

export function MatrixRain({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let drops: number[] = [];
    let cols = 0;

    function resize() {
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;
      if (!w || !h) return;
      canvas!.width  = w;
      canvas!.height = h;
      cols = Math.floor(w / CHAR_SIZE);
      const prev = drops.slice();
      drops = Array.from({ length: cols }, (_, i) =>
        prev[i] ?? Math.floor(Math.random() * (h / CHAR_SIZE))
      );
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let frame: number;
    let tick = 0;

    function draw() {
      frame = requestAnimationFrame(draw);
      tick++;
      if (tick % FRAME_SKIP !== 0) return;

      const { width: w, height: h } = canvas!;

      // Semi-transparent fill creates the fade trail
      ctx!.fillStyle = "rgba(10, 10, 11, 0.18)";
      ctx!.fillRect(0, 0, w, h);

      ctx!.font = `${CHAR_SIZE}px monospace`;

      for (let i = 0; i < cols; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const x = i * CHAR_SIZE;
        const y = drops[i] * CHAR_SIZE;

        // Leading character — bright white-cyan
        ctx!.fillStyle = "#d0ffff";
        ctx!.fillText(char, x, y);

        // Second character — medium cyan
        if (drops[i] > 1) {
          ctx!.fillStyle = "rgba(0, 243, 255, 0.55)";
          ctx!.fillText(
            CHARS[Math.floor(Math.random() * CHARS.length)],
            x,
            y - CHAR_SIZE
          );
        }

        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }

    draw();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: "block", width: "100%", height: "100%" }}
      className={className}
    />
  );
}
