"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useDialogs } from "@/contexts/DialogContext";

type IdleAnim = "none" | "scan-flash" | "glitch-flash" | "hue-flash";
const IDLE_ANIMS: IdleAnim[] = ["scan-flash", "glitch-flash", "hue-flash"];

interface Props {
  avatarUrl: string | null;
  displayName: string;
  email: string;
}

export function AvatarFrame({ avatarUrl, displayName, email }: Props) {
  const { open, dialogs } = useDialogs();
  const [idle, setIdle] = useState<IdleAnim>("none");
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Consider any open avatar dialog as "open" for this frame
  const dialogOpen = dialogs.some((d) => d.type === "avatar");

  // Random idle animation — fires every 8-20s when no avatar dialog is open
  useEffect(() => {
    if (dialogOpen || !avatarUrl) return;

    function scheduleNext() {
      idleTimer.current = setTimeout(() => {
        const anim = IDLE_ANIMS[Math.floor(Math.random() * IDLE_ANIMS.length)];
        setIdle(anim);
        setTimeout(() => { setIdle("none"); scheduleNext(); }, 900);
      }, 8000 + Math.random() * 12000);
    }

    scheduleNext();
    return () => { if (idleTimer.current) clearTimeout(idleTimer.current); };
  }, [dialogOpen, avatarUrl]);

  function openDialog() {
    if (!avatarUrl) return;
    open({ type: "avatar", data: { avatarUrl, displayName, email } });
  }

  // ── No avatar ─────────────────────────────────────────────────────────
  if (!avatarUrl) {
    return (
      <div className="aspect-square w-full border border-[#00f3ff]/30 bg-[#0e0e10] relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center">
          <span className="material-symbols-outlined text-6xl text-[#3a494b]">person</span>
        </div>
        <div className="absolute top-2 right-2 flex items-center space-x-1">
          <span className="w-1 h-1 bg-[#b9cacb]/30" />
          <span className="text-[8px] font-mono text-[#b9cacb]/30 uppercase">No_Feed</span>
        </div>
      </div>
    );
  }

  // ── Idle filter ────────────────────────────────────────────────────────
  const idleFilter =
    idle === "scan-flash"   ? "grayscale(100%) brightness(1.4) contrast(1.2)" :
    idle === "glitch-flash" ? "grayscale(100%) hue-rotate(90deg) invert(0.1)" :
    idle === "hue-flash"    ? "grayscale(0%) hue-rotate(180deg) saturate(2) brightness(1.1)" :
    "grayscale(100%)";

  return (
    <div
      className={`aspect-square w-full bg-[#0e0e10] relative overflow-hidden group/img cursor-crosshair ${idle !== "none" ? "avatar-idle-pulse" : ""}`}
      onClick={openDialog}
      title="Click to inspect"
    >
      {/* Image */}
      <div className="absolute inset-0 transition-all duration-200" style={{ filter: idleFilter }}>
        <Image
          src={avatarUrl}
          alt="Operator portrait"
          fill
          className={`object-cover transition-transform duration-500 group-hover/img:scale-105 ${idle === "glitch-flash" ? "avatar-glitch" : ""}`}
          priority
          unoptimized
        />
      </div>

      {/* Camera GUI — corner brackets */}
      <div className="absolute inset-0 pointer-events-none">
        <span className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-[#00F3FF]/60 group-hover/img:border-[#00F3FF] transition-colors duration-150" />
        <span className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-[#00F3FF]/60 group-hover/img:border-[#00F3FF] transition-colors duration-150" />
        <span className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-[#00F3FF]/60 group-hover/img:border-[#00F3FF] transition-colors duration-150" />
        <span className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-[#00F3FF]/60 group-hover/img:border-[#00F3FF] transition-colors duration-150" />
        {/* Crosshair */}
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 border border-[#00F3FF]/20 rotate-45 group-hover/img:border-[#00F3FF]/50 transition-colors" />
        <span className="absolute top-1/2 left-1/2 -translate-x-px -translate-y-2 w-px h-4 bg-[#00F3FF]/20 group-hover/img:bg-[#00F3FF]/50 transition-colors" />
        <span className="absolute top-1/2 left-1/2 -translate-x-2 -translate-y-px w-4 h-px bg-[#00F3FF]/20 group-hover/img:bg-[#00F3FF]/50 transition-colors" />
        {/* HUD labels */}
        <span className="absolute top-2 left-1/2 -translate-x-1/2 font-mono text-[7px] text-[#00F3FF]/40 tracking-widest group-hover/img:text-[#00F3FF]/70 transition-colors">REC ●</span>
        <span className="absolute bottom-2 left-2 font-mono text-[7px] text-[#00F3FF]/30 tracking-widest group-hover/img:text-[#00F3FF]/60 transition-colors">FOCAL:AUTO</span>
        <span className="absolute bottom-2 right-2 font-mono text-[7px] text-[#00F3FF]/30 tracking-widest group-hover/img:text-[#00F3FF]/60 transition-colors">ISO:400</span>

        {/* Idle scan line */}
        {idle === "scan-flash" && (
          <div className="absolute inset-x-0 top-0 h-full overflow-hidden">
            <div className="w-full h-0.5 bg-[#00F3FF] shadow-[0_0_10px_4px_rgba(0,243,255,0.5)] animate-scan-line" />
          </div>
        )}

        <div className="scanline-overlay absolute inset-0 opacity-20" />
      </div>

      {/* Inspect button — slides up from bottom on hover */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover/img:translate-y-0 transition-transform duration-200 bg-[#0a0a0b]/95 border-t border-[#00F3FF]/40 px-3 py-2.5 flex items-center justify-center gap-2 pointer-events-none">
        <span className="material-symbols-outlined text-base text-[#00F3FF]">manage_search</span>
        <span className="font-mono text-[11px] text-[#00F3FF] tracking-widest font-bold">INSPECT_OPERATOR</span>
        <span className="font-mono text-[9px] text-[#00F3FF]/50 ml-1">→</span>
      </div>
    </div>
  );
}
