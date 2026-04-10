"use client";

import { useEffect } from "react";
import Link from "next/link";
import { logout } from "@/app/login/actions";
import { useDraggable } from "@/hooks/useDraggable";
import { useDialogs } from "@/contexts/DialogContext";

interface SystemDialogProps {
  id: string;
  cascadeIndex: number;
  onReplay: () => void;
}

export function SystemDialog({ id, cascadeIndex, onReplay }: SystemDialogProps) {
  const { close, focus, isTop, zIndexOf } = useDialogs();
  const offset = { x: cascadeIndex * 28, y: cascadeIndex * 22 };
  const { isDragging, startMouse, startTouch, dialogStyle } = useDraggable(offset);

  // Escape closes only the topmost dialog
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isTop(id)) close(id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, close, isTop]);

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="System Control"
      className="fixed w-[340px] bg-[#131315] border border-[#00F3FF]/30 shadow-[0_0_40px_rgba(0,243,255,0.12)] select-none"
      style={{ ...dialogStyle, zIndex: zIndexOf(id) }}
      onMouseDown={() => focus(id)}
    >
      {/* ── Title bar ─────────────────────────────────────────────── */}
      <div
        className={`bg-[#1b1b1d] border-b border-[#00F3FF]/20 px-4 py-2.5 flex items-center justify-between ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        onMouseDown={startMouse}
        onTouchStart={startTouch}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00F3FF] animate-pulse shadow-[0_0_5px_#00F3FF]" />
          <span className="font-headline text-[10px] tracking-[0.3em] uppercase text-[#00F3FF]">SYSTEM_CONTROL</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[9px] text-[#b9cacb]/30 tracking-widest">PID:0001</span>
          <button
            onClick={() => close(id)}
            aria-label="Close"
            className="text-[#b9cacb]/60 hover:text-white hover:bg-[#00F3FF]/15 p-1 transition-all leading-none"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      </div>

      {/* ── Operator info ────────────────────────────────────────── */}
      <div className="px-4 py-3 border-b border-[#3a494b]/20 space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-mono text-[#b9cacb]/50 tracking-widest uppercase">Operator</span>
          <span className="text-[10px] font-headline font-black text-[#FE00FE] tracking-widest">COMMANDER</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-mono text-[#b9cacb]/50 tracking-widest uppercase">Clearance</span>
          <span className="text-[9px] font-mono text-[#00F3FF]/80">LVL_99_ARCHITECT</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-mono text-[#b9cacb]/50 tracking-widest uppercase">Session</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[9px] font-mono text-[#e5e1e4]/60">0x4F...B2A</span>
          </div>
        </div>
      </div>

      {/* ── Actions ─────────────────────────────────────────────── */}
      <div className="p-3 space-y-1.5">
        <div className="flex gap-1.5">
          <Link href="/settings" onClick={() => close(id)} className="flex-1 flex items-center justify-between px-3 py-2 font-mono text-[10px] border border-[#3a494b]/20 text-[#00F3FF]/70 hover:border-[#00F3FF]/40 hover:bg-[#00F3FF]/5 hover:text-[#00F3FF] transition-all group">
            <span>&gt; ./settings --panel</span>
            <span className="material-symbols-outlined text-sm opacity-40 group-hover:opacity-100 transition-opacity">settings</span>
          </Link>
          <button onClick={onReplay} title="Replay boot sequence" className="px-2.5 flex items-center justify-center border border-[#3a494b]/20 text-[#b9cacb]/40 hover:border-[#00F3FF]/40 hover:bg-[#00F3FF]/5 hover:text-[#00F3FF] transition-all group">
            <span className="material-symbols-outlined text-base opacity-60 group-hover:opacity-100 transition-opacity">replay</span>
          </button>
        </div>
        <Link href="/id" onClick={() => close(id)} className="w-full flex items-center justify-between px-3 py-2 font-mono text-[10px] border border-[#3a494b]/20 text-[#00F3FF]/70 hover:border-[#00F3FF]/40 hover:bg-[#00F3FF]/5 hover:text-[#00F3FF] transition-all group">
          <span>&gt; ./id --view-profile</span>
          <span className="material-symbols-outlined text-sm opacity-40 group-hover:opacity-100 transition-opacity">person</span>
        </Link>
        <form action={logout}>
          <button type="submit" className="w-full flex items-center justify-between px-3 py-2 font-mono text-[10px] border border-red-500/20 text-red-400/70 hover:border-red-500/50 hover:bg-red-500/5 hover:text-red-400 transition-all group">
            <span>&gt; ./logout --flush-session</span>
            <span className="material-symbols-outlined text-sm opacity-40 group-hover:opacity-100 transition-opacity">logout</span>
          </button>
        </form>
      </div>

      {/* ── Status strip ────────────────────────────────────────── */}
      <div className="px-4 py-2 border-t border-[#3a494b]/20 flex justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-[#00F3FF] animate-pulse" />
          <span className="text-[8px] font-mono text-[#b9cacb]/40 tracking-widest uppercase">KERNEL: STABLE</span>
        </div>
        <span className="text-[8px] font-mono text-[#b9cacb]/30 tracking-widest">[ESC] to close</span>
      </div>

      <div className="scanline-overlay absolute inset-0 pointer-events-none opacity-30" />
    </div>
  );
}
