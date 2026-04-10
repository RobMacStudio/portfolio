"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pick, CONNECTION_STATES, KERNEL_STATES, CENTER_MESSAGES, SESSION_IDS, BANDWIDTH_LABELS } from "@/lib/flavor-texts";

interface FooterSlot {
  connection: string;
  kernel: string;
  center: string;
  sessionId: string;
  bandwidth: string;
}

function randomSlot(): FooterSlot {
  return {
    connection: pick(CONNECTION_STATES),
    kernel:     pick(KERNEL_STATES),
    center:     pick(CENTER_MESSAGES),
    sessionId:  pick(SESSION_IDS),
    bandwidth:  pick(BANDWIDTH_LABELS),
  };
}

export function StatusFooter({ className = "" }: { className?: string }) {
  const [slot, setSlot] = useState<FooterSlot>(randomSlot);
  const [glitching, setGlitching] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleNext = useCallback(() => {
    const delay = 30_000 + Math.random() * 270_000; // 30 s – 5 min
    timerRef.current = setTimeout(() => {
      setGlitching(true);
      setTimeout(() => {
        setSlot(randomSlot());
        setGlitching(false);
        scheduleNext();
      }, 350);
    }, delay);
  }, []);

  useEffect(() => {
    scheduleNext();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [scheduleNext]);

  const gc = glitching ? "text-glitch-anim" : "";

  return (
    <footer className={`hidden md:flex fixed bottom-0 left-0 right-0 bg-[#0e0e10]/90 backdrop-blur-md px-6 py-2 justify-between items-center z-50 border-t border-[#3a494b]/20 ${className}`}>

      {/* Left — status indicators */}
      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-2">
          <div className={`w-1.5 h-1.5 rounded-full shadow-[0_0_5px_#00f3ff] ${glitching ? "bg-[#FE00FE]" : "bg-[#00f3ff] animate-pulse"}`} />
          <span className={`text-[10px] font-mono text-[#b9cacb] tracking-widest uppercase ${gc}`}>
            {slot.connection}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`w-1.5 h-1.5 rounded-full ${glitching ? "bg-[#00F3FF] animate-pulse" : "bg-[#FE00FE]"}`} />
          <span className={`text-[10px] font-mono text-[#b9cacb] tracking-widest uppercase ${gc}`}>
            {slot.kernel}
          </span>
        </div>
      </div>

      {/* Centre — system message */}
      <div className={`text-[9px] font-mono text-[#00f3ff]/40 tracking-[0.2em] uppercase hidden md:block ${gc}`}>
        {slot.center}
      </div>

      {/* Right — bandwidth bar + session ID */}
      <div className="flex items-center space-x-4">
        <div className="h-4 w-[100px] bg-[#353437] relative hidden sm:block overflow-hidden">
          <div
            className={`h-full transition-all duration-700 ${glitching ? "bg-[#FE00FE]/40 w-full" : "bg-[#00F3FF]/20 w-2/3"}`}
          />
          <span className={`absolute inset-0 flex items-center justify-center text-[8px] font-mono text-[#e5e1e4]/60 ${gc}`}>
            {slot.bandwidth}
          </span>
        </div>
        <span className={`text-[9px] font-mono text-[#00F3FF]/60 ${gc}`}>
          {slot.sessionId}
        </span>
      </div>
    </footer>
  );
}
