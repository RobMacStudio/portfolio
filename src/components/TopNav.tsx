"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useFlavorText } from "@/hooks/useFlavorText";
import { SYSTEM_NAMES } from "@/lib/flavor-texts";

const NAV_LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/id", label: "Identity" },
  { href: "/projects", label: "Projects" },
  { href: "/system", label: "System" },
];

interface Metrics {
  cpu: number;
  ram: number;
  ramUsedGb: number;
  ramTotalGb: number;
  updatedAt: string;
}

function cpuColor(v: number) {
  if (v >= 80) return "text-red-400";
  if (v >= 50) return "text-yellow-400";
  return "text-[#e3fdff]/40";
}
function ramColor(v: number) {
  if (v >= 85) return "text-red-400";
  if (v >= 60) return "text-yellow-400";
  return "text-[#e3fdff]/40";
}

interface TopNavProps {
  onOpenSystemMenu: () => void;
  className?: string;
}

export function TopNav({ onOpenSystemMenu, className = "" }: TopNavProps) {
  const pathname = usePathname();
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const { text: sysName, glitching: sysGlitch } = useFlavorText(SYSTEM_NAMES);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const es = new EventSource("/api/system/metrics/stream");
    es.onmessage = (e) => {
      try { setMetrics(JSON.parse(e.data)); } catch { /* ignore malformed */ }
    };
    es.onerror = () => { /* silently ignore — browser auto-reconnects */ };
    return () => es.close();
  }, []);

  const cpuVal = metrics?.cpu ?? 0;
  const ramVal = metrics?.ram ?? 0;
  const hasData = metrics !== null;
  const stale = hasData && Date.now() - new Date(metrics!.updatedAt).getTime() > 60_000;

  return (
    <nav className={`hidden md:flex bg-[#131315] border-b border-[#00F3FF]/20 shadow-[0_1px_15px_rgba(0,243,255,0.1)] justify-between items-center w-full px-6 py-3 fixed top-0 z-50 ${className}`}>
      {/* Logotype */}
      <div className={`text-xl font-bold text-[#00F3FF] drop-shadow-[0_0_8px_rgba(0,243,255,0.8)] font-headline uppercase tracking-tighter select-none ${sysGlitch ? "text-glitch-anim" : ""}`}>
        {sysName}
      </div>

      {/* Centre nav */}
      <div className="flex space-x-8">
        {NAV_LINKS.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`font-headline uppercase tracking-tighter text-xs transition-colors duration-150 ${
                active
                  ? "text-[#00F3FF] border-b-2 border-[#00F3FF] pb-1"
                  : "text-[#00F3FF]/50 hover:text-[#00F3FF]"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>

      {/* Live metrics + actions */}
      <div className="flex items-center space-x-4">
        <div className="flex flex-col items-end mr-2 min-w-[76px]">
          <div className="flex items-center gap-1.5">
            {stale ? (
              <span className="w-1 h-1 rounded-full bg-yellow-400" title="Metrics stale" />
            ) : hasData ? (
              <span className="w-1 h-1 rounded-full bg-[#00F3FF] animate-pulse" />
            ) : null}
            <span className={`text-[8px] font-mono ${cpuColor(cpuVal)}`}>
              CPU: {hasData ? `${cpuVal.toFixed(0)}%` : "—"}
            </span>
          </div>
          <span className={`text-[8px] font-mono ${ramColor(ramVal)}`}>
            {hasData && metrics!.ramUsedGb > 0
              ? `MEM: ${metrics!.ramUsedGb.toFixed(1)}/${metrics!.ramTotalGb.toFixed(0)}GB`
              : `MEM: ${hasData ? `${ramVal.toFixed(0)}%` : "—"}`}
          </span>
        </div>

        <button
          aria-label="Open system menu"
          onClick={onOpenSystemMenu}
          className="p-1 text-[#00F3FF] hover:bg-[#00F3FF]/10 hover:shadow-[0_0_10px_rgba(0,243,255,0.3)] transition-all active:scale-95 duration-75"
        >
          <span className="material-symbols-outlined text-xl">power_settings_new</span>
        </button>
      </div>
    </nav>
  );
}
