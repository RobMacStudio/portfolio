"use client";

import { useSystemName } from "@/contexts/SystemNameContext";

export function SystemPageHeader() {
  const { name: sysName, glitching } = useSystemName();
  return (
    <div>
      <div className="flex items-center space-x-3 mb-1">
        <span className="text-xs font-mono text-[#00F3FF]/50">SYSTEM_ROOT //</span>
        <h1 className="text-4xl font-black font-headline text-[#e3fdff] tracking-tighter uppercase">
          System
        </h1>
      </div>
      <p className={`text-[#b9cacb] font-label text-xs tracking-widest opacity-70${glitching ? " text-glitch-anim" : ""}`}>
        {sysName} // OPERATOR_CONSOLE // SECURE_CHANNEL_ACTIVE
      </p>
    </div>
  );
}
