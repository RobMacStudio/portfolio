"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useDraggable } from "@/hooks/useDraggable";
import { useDialogs } from "@/contexts/DialogContext";

type AvatarAction = "none" | "scan" | "desaturate" | "enhance" | "glitch";

interface Props {
  id: string;
  cascadeIndex: number;
  avatarUrl: string;
  displayName: string;
  email: string;
}

export function AvatarDialog({ id, cascadeIndex, avatarUrl, displayName, email }: Props) {
  const { close, focus, isTop, zIndexOf } = useDialogs();
  const offset = { x: cascadeIndex * 28, y: cascadeIndex * 22 };
  const { isDragging, startMouse, startTouch, dialogStyle } = useDraggable(offset);

  const [action, setAction] = useState<AvatarAction>("none");
  const [scanLine, setScanLine] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [desatPct, setDesatPct] = useState(100);

  function addLog(msg: string) {
    setLog((prev) => [...prev.slice(-5), `> ${msg}`]);
  }

  // Escape closes topmost only
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isTop(id)) close(id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, close, isTop]);

  // Scan animation
  useEffect(() => {
    if (action !== "scan") return;
    addLog("INITIATING_BIOMETRIC_SCAN...");
    setScanLine(0);
    let line = 0;
    const id_ = setInterval(() => {
      line += 2;
      setScanLine(line);
      if (line >= 100) {
        clearInterval(id_);
        addLog("SCAN_COMPLETE — ID: CONFIRMED");
        addLog("THREAT_LEVEL: NONE");
        setTimeout(() => setAction("none"), 600);
      }
    }, 18);
    return () => clearInterval(id_);
  }, [action]);

  function runDesaturate() {
    if (action !== "none") return;
    setAction("desaturate");
    addLog("APPLYING_FILTER...");
    let pct = desatPct;
    const target = pct > 50 ? 0 : 100;
    const step = target > pct ? 4 : -4;
    const iv = setInterval(() => {
      pct += step;
      if ((step > 0 && pct >= target) || (step < 0 && pct <= target)) {
        pct = target;
        clearInterval(iv);
        addLog(target === 0 ? "COLORIZE: FULL_SPECTRUM_RESTORED" : "GREYSCALE: APPLIED");
        setAction("none");
      }
      setDesatPct(pct);
    }, 16);
  }

  function runEnhance() {
    if (action !== "none") return;
    setAction("enhance");
    addLog("RUNNING_IMAGE_ENHANCEMENT_v2...");
    setTimeout(() => { addLog("ENHANCEMENT_COMPLETE"); setAction("none"); }, 1800);
  }

  function runGlitch() {
    if (action !== "none") return;
    setAction("glitch");
    addLog("SIGNAL_CORRUPTED — ATTEMPTING_RECOVERY...");
    setTimeout(() => { addLog("SIGNAL_RESTORED"); setAction("none"); }, 1200);
  }

  function imageFilter() {
    const base = `grayscale(${desatPct}%)`;
    if (action === "scan")    return `${base} brightness(1.1) contrast(1.1)`;
    if (action === "enhance") return `${base} hue-rotate(180deg) saturate(3) brightness(1.3)`;
    if (action === "glitch")  return `${base} hue-rotate(90deg) invert(0.15)`;
    return base;
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Operator Identity Record"
      className="fixed w-[360px] bg-[#0a0a0b] border border-[#00F3FF]/30 shadow-[0_0_60px_rgba(0,243,255,0.15)] select-none overflow-hidden"
      style={{ ...dialogStyle, zIndex: zIndexOf(id) }}
      onMouseDown={() => focus(id)}
    >
      {/* ── Title bar ─────────────────────────────────────────────── */}
      <div
        className={`bg-[#131315] border-b border-[#00F3FF]/15 px-4 py-2 flex items-center justify-between ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        onMouseDown={startMouse}
        onTouchStart={startTouch}
      >
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00F3FF] animate-pulse shadow-[0_0_4px_#00F3FF]" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#00F3FF] uppercase">ID_RECORD // PERSONNEL</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] text-[#b9cacb]/30 tracking-widest">PID:0x99</span>
          <button
            onClick={() => close(id)}
            aria-label="Close"
            className="text-[#b9cacb]/60 hover:text-white hover:bg-[#00F3FF]/15 p-1 transition-all"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      </div>

      {/* ── Photo frame ───────────────────────────────────────────── */}
      <div className="relative bg-[#0e0e10] overflow-hidden" style={{ aspectRatio: "1" }}>
        <div className="absolute inset-0" style={{ filter: imageFilter() }}>
          <Image
            src={avatarUrl}
            alt={displayName}
            fill
            className={`object-cover w-full h-full ${action === "glitch" ? "avatar-glitch" : ""} ${action === "enhance" ? "avatar-enhance" : ""}`}
            unoptimized
            priority
          />
        </div>

        {/* Camera GUI overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#00F3FF]/80" />
          <span className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#00F3FF]/80" />
          <span className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#00F3FF]/80" />
          <span className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#00F3FF]/80" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 border border-[#00F3FF]/30 rotate-45" />
          <span className="absolute top-1/2 left-1/2 -translate-x-px -translate-y-2 w-px h-4 bg-[#00F3FF]/30" />
          <span className="absolute top-1/2 left-1/2 -translate-x-2 -translate-y-px w-4 h-px bg-[#00F3FF]/30" />
          <span className="absolute top-3 left-1/2 -translate-x-1/2 font-mono text-[8px] text-[#00F3FF]/50 tracking-widest">REC ●</span>
          <span className="absolute bottom-3 left-3 font-mono text-[8px] text-[#00F3FF]/40 tracking-widest">FOCAL:AUTO</span>
          <span className="absolute bottom-3 right-3 font-mono text-[8px] text-[#00F3FF]/40 tracking-widest">ISO:400</span>
          <div className="scanline-overlay absolute inset-0 opacity-20" />
        </div>

        {/* Status badge */}
        <div className="absolute top-3 right-3 font-mono text-[8px] text-[#00F3FF] bg-[#0a0a0b]/80 px-1.5 py-0.5 border border-[#00F3FF]/30 tracking-widest pointer-events-none">
          {action === "none" ? "STANDBY" : action.toUpperCase()}
        </div>

        {/* Scan beam */}
        {action === "scan" && (
          <>
            <div
              className="absolute left-0 right-0 h-0.5 bg-[#00F3FF] shadow-[0_0_12px_4px_rgba(0,243,255,0.6)] pointer-events-none"
              style={{ top: `${scanLine}%`, transition: "none" }}
            />
            <div className="absolute inset-0 bg-[#00F3FF]/5 pointer-events-none" />
          </>
        )}

        {action === "enhance" && (
          <div className="absolute inset-0 pointer-events-none avatar-enhance-overlay" />
        )}

        {action === "glitch" && (
          <>
            <div className="absolute inset-0 pointer-events-none avatar-glitch-r" style={{ mixBlendMode: "screen" }} />
            <div className="absolute inset-0 pointer-events-none avatar-glitch-b" style={{ mixBlendMode: "screen" }} />
          </>
        )}
      </div>

      {/* ── Terminal log ──────────────────────────────────────────── */}
      <div className="bg-[#050507] px-3 py-2 min-h-[56px] font-mono text-[9px] text-[#00F3FF]/50 space-y-0.5 border-b border-[#3a494b]/20">
        {log.length === 0
          ? <span className="text-[#b9cacb]/20">// awaiting command input</span>
          : log.map((l, i) => (
            <div key={i} className={i === log.length - 1 ? "text-[#00F3FF]/80" : "text-[#00F3FF]/30"}>{l}</div>
          ))
        }
      </div>

      {/* ── Actions ───────────────────────────────────────────────── */}
      <div className="p-3 grid grid-cols-2 gap-1.5">
        <button onClick={() => { if (action === "none") setAction("scan"); }} disabled={action !== "none"}
          className="flex items-center gap-2 px-3 py-2 font-mono text-[10px] border border-[#00F3FF]/20 text-[#00F3FF]/60 hover:border-[#00F3FF]/50 hover:bg-[#00F3FF]/8 hover:text-[#00F3FF] disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <span className="material-symbols-outlined text-sm">radar</span>BIOMETRIC_SCAN
        </button>
        <button onClick={runDesaturate} disabled={action !== "none"}
          className="flex items-center gap-2 px-3 py-2 font-mono text-[10px] border border-[#b9cacb]/15 text-[#b9cacb]/50 hover:border-[#b9cacb]/40 hover:bg-[#b9cacb]/5 hover:text-[#b9cacb]/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <span className="material-symbols-outlined text-sm">tonality</span>
          {desatPct > 50 ? "COLORIZE" : "GREYSCALE"}
        </button>
        <button onClick={runEnhance} disabled={action !== "none"}
          className="flex items-center gap-2 px-3 py-2 font-mono text-[10px] border border-[#FE00FE]/20 text-[#FE00FE]/60 hover:border-[#FE00FE]/50 hover:bg-[#FE00FE]/8 hover:text-[#FE00FE] disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <span className="material-symbols-outlined text-sm">auto_fix_high</span>ENHANCE
        </button>
        <button onClick={runGlitch} disabled={action !== "none"}
          className="flex items-center gap-2 px-3 py-2 font-mono text-[10px] border border-red-500/20 text-red-400/60 hover:border-red-500/40 hover:bg-red-500/8 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <span className="material-symbols-outlined text-sm">broken_image</span>CORRUPT_SIG
        </button>
        <a href={`mailto:${email}`}
          className="col-span-2 flex items-center justify-between px-3 py-2 font-mono text-[10px] border border-[#00F3FF]/20 text-[#00F3FF]/60 hover:border-[#00F3FF]/50 hover:bg-[#00F3FF]/8 hover:text-[#00F3FF] transition-all group"
          onClick={() => addLog(`COMMS_ESTABLISHED → ${email}`)}>
          <span>&gt; ./establish_comms --direct</span>
          <span className="material-symbols-outlined text-sm opacity-40 group-hover:opacity-100 transition-opacity">mail</span>
        </a>
      </div>

      {/* ── Status strip ──────────────────────────────────────────── */}
      <div className="px-3 py-1.5 border-t border-[#3a494b]/20 flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-[#00F3FF] animate-pulse" />
          <span className="font-mono text-[8px] text-[#b9cacb]/30 tracking-widest uppercase">{displayName}</span>
        </div>
        <span className="font-mono text-[8px] text-[#b9cacb]/20 tracking-widest">[ESC] close</span>
      </div>

      <div className="scanline-overlay absolute inset-0 pointer-events-none opacity-20" />
    </div>
  );
}
