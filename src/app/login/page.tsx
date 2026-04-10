"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useDialogs } from "@/contexts/DialogContext";
import { MatrixRain } from "@/components/MatrixRain";

const SESSION_ID = "A4F29C81";

export default function LoginPage() {
  const { open, close } = useDialogs();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") ?? "";
  const idRef = useRef<string | null>(null);

  // Open the LoginDialog (rendered in DialogLayer) automatically on mount
  useEffect(() => {
    idRef.current = open({ type: "login", data: { from } });
    return () => {
      if (idRef.current) close(idRef.current);
    };
  // open/close are stable; from is fixed once the page loads
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Full-screen matrix background — covers TopNav/Sidebar (z-50) but sits
  // below the LoginDialog (z-400+) rendered in DialogLayer
  return (
    <div className="fixed inset-0 z-[390] bg-[#0a0a0b] flex items-center justify-center overflow-hidden">
      {/* Matrix rain */}
      <div className="absolute inset-0">
        <MatrixRain className="opacity-45" />
      </div>

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 20%, rgba(10,10,11,0.75) 100%)",
        }}
      />

      {/* Scanline */}
      <div className="scanline-overlay absolute inset-0 pointer-events-none opacity-35" />

      {/* Corner HUD labels */}
      <div className="absolute top-4 left-4 text-[#00F3FF]/25 font-mono text-[10px] tracking-widest pointer-events-none">
        <div>SYS // 0x{SESSION_ID}</div>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
          <span>NODE_ACTIVE</span>
        </div>
      </div>
      <div className="absolute top-4 right-4 text-[#00F3FF]/25 font-mono text-[10px] tracking-widest text-right pointer-events-none">
        <div>SECTOR: ALPHA_7</div>
        <div className="mt-1">CLEARANCE: PENDING</div>
      </div>
      <div className="absolute bottom-4 left-4 text-[#00F3FF]/15 font-mono text-[9px] pointer-events-none">
        © VANGUARD_SYSTEMS // NEURAL_NET_PORTAL_STABLE
      </div>
      <div className="absolute bottom-4 right-4 text-[#00F3FF]/15 font-mono text-[9px] pointer-events-none">
        PROTOCOL: ENCRYPTED_HANDSHAKE_v3
      </div>
    </div>
  );
}
