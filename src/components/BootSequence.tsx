"use client";

import { useEffect, useRef, useState } from "react";

const BOOT_LINES: { text: string; cls: string }[] = [
  { text: "SYSTEM_OS_v2.0 // NEURAL_NET_PORTAL",           cls: "text-[#00F3FF] font-bold tracking-widest" },
  { text: "──────────────────────────────────────────────", cls: "text-[#3a494b]" },
  { text: "[BIOS] POST sequence complete — no errors",      cls: "text-[#b9cacb]/60" },
  { text: "[KERN] Loading kernel v2.0.1-stable...    [OK]", cls: "text-[#b9cacb]/70" },
  { text: "[KERN] Memory test 32 GB verified          [OK]", cls: "text-[#b9cacb]/70" },
  { text: "[KERN] Mounting encrypted filesystem...   [OK]", cls: "text-[#b9cacb]/70" },
  { text: "[NET]  Establishing neural link...        [OK]", cls: "text-[#b9cacb]/70" },
  { text: "[AUTH] Spawning authentication daemon...  [OK]", cls: "text-[#b9cacb]/70" },
  { text: "[CMS]  Connecting to content layer...    [OK]",  cls: "text-[#b9cacb]/70" },
  { text: "[TLS]  Certificate chain validated        [OK]", cls: "text-[#b9cacb]/70" },
  { text: "──────────────────────────────────────────────", cls: "text-[#3a494b]" },
  { text: "BOOT_SEQUENCE COMPLETE // LAUNCHING PORTAL",     cls: "text-[#FE00FE] font-bold tracking-widest" },
];

type Stage = "expand" | "typing" | "collapse" | "done";

interface Props {
  onComplete: () => void;
}

export function BootSequence({ onComplete }: Props) {
  const [stage, setStage] = useState<Stage>("expand");
  const [visibleLines, setVisibleLines] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    // expand animation lasts 600 ms (CSS), then start typing
    const t1 = setTimeout(() => {
      setStage("typing");

      let i = 0;
      const interval = setInterval(() => {
        i++;
        setVisibleLines(i);
        if (i >= BOOT_LINES.length) {
          clearInterval(interval);
          // pause on last line, then collapse
          setTimeout(() => {
            setStage("collapse");
            // collapse animation lasts 700 ms, then done
            setTimeout(() => {
              setStage("done");
              onComplete();
            }, 720);
          }, 550);
        }
      }, 110);
    }, 650);

    return () => {
      clearTimeout(t1);
      startedRef.current = false;
    };
  }, [onComplete]);

  if (stage === "done") return null;

  return (
    <div
      className="fixed inset-0 z-[300] bg-[#050507] flex items-center justify-center overflow-hidden"
    >
      {/* Scanline texture */}
      <div className="scanline-overlay absolute inset-0 pointer-events-none z-0 opacity-50" />

      {/* Centre ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 30% at 50% 50%, rgba(0,243,255,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Terminal dialog ─────────────────────────────────────────────── */}
      <div
        className={`relative z-10 w-full max-w-xl mx-4 bg-[#0a0a0b] border border-[#00F3FF]/25 shadow-[0_0_80px_rgba(0,243,255,0.18)] ${
          stage === "expand"   ? "boot-dialog-expand"   : ""
        } ${
          stage === "collapse" ? "boot-dialog-collapse" : ""
        }`}
      >
        {/* Title bar */}
        <div className="bg-[#131315] border-b border-[#00F3FF]/15 px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/40   border border-red-500/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 border border-yellow-500/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#00F3FF]/50  border border-[#00F3FF]/20 shadow-[0_0_5px_rgba(0,243,255,0.5)]" />
            </div>
            <span className="font-headline text-[10px] tracking-[0.3em] uppercase text-[#00F3FF]">
              SYSTEM_OS_v2.0 // BOOT_SEQUENCE
            </span>
          </div>
          <span className="font-mono text-[9px] text-[#b9cacb]/30">v2.0.1-stable</span>
        </div>

        {/* Boot log */}
        <div className="px-5 py-4 font-mono text-[11px] leading-[1.65] min-h-[230px]">
          {BOOT_LINES.slice(0, visibleLines).map((line, i) => {
            const hasOk = line.text.endsWith("[OK]");
            return (
              <div key={i} className={line.cls}>
                {hasOk ? (
                  <>
                    <span>{line.text.replace("[OK]", "")}</span>
                    <span className="text-[#00F3FF]">[OK]</span>
                  </>
                ) : (
                  line.text
                )}
              </div>
            );
          })}

          {/* Blinking cursor while typing */}
          {stage === "typing" && visibleLines < BOOT_LINES.length && (
            <span className="inline-block w-2 h-[13px] bg-[#00F3FF]/80 animate-pulse align-text-bottom ml-0.5" />
          )}
        </div>

        {/* Progress bar */}
        <div className="border-t border-[#3a494b]/20 px-4 py-2.5 flex items-center gap-3">
          <div className="flex-1 h-px bg-[#3a494b]/30 relative overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-[#00F3FF] transition-all duration-100"
              style={{
                width: `${Math.round((visibleLines / BOOT_LINES.length) * 100)}%`,
                boxShadow: "0 0 6px rgba(0,243,255,0.6)",
              }}
            />
          </div>
          <span className="font-mono text-[8px] text-[#00F3FF]/50 shrink-0 w-8 text-right">
            {Math.round((visibleLines / BOOT_LINES.length) * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
