"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { authenticate } from "@/app/login/actions";
import { useDraggable } from "@/hooks/useDraggable";
import { useDialogs } from "@/contexts/DialogContext";

const PROTECTED = ["/system"];

const BOOT_LINES = [
  { prefix: "[AUTH]", text: " INTERCEPT: route requires ACL ≥ 3", color: "text-yellow-400" },
  { prefix: "[SYS] ", text: " Spawning auth_daemon...    [OK]",   color: "text-[#00F3FF]/70" },
  { prefix: "[SYS] ", text: " Awaiting operator credentials...",  color: "text-[#00F3FF]/70" },
];

interface Props {
  id: string;
  cascadeIndex: number;
  from: string;
}

export function LoginDialog({ id, cascadeIndex, from }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { close, focus, isTop, zIndexOf } = useDialogs();

  const offset = { x: cascadeIndex * 28, y: cascadeIndex * 22 };
  const { isDragging, startMouse, startTouch, dialogStyle } = useDraggable(offset);

  const [state, action, isPending] = useActionState(authenticate, null);
  const [shakeForm,    setShakeForm]    = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const [bootDone,     setBootDone]     = useState(false);
  const inputRef   = useRef<HTMLInputElement>(null);
  const startedRef = useRef(false);

  // Boot sequence
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setVisibleLines(i);
      if (i >= BOOT_LINES.length) {
        clearInterval(timer);
        setTimeout(() => {
          setBootDone(true);
          setTimeout(() => inputRef.current?.focus(), 80);
        }, 200);
      }
    }, 90);
    return () => { clearInterval(timer); startedRef.current = false; };
  }, []);

  // Shake on wrong passphrase
  useEffect(() => {
    if (!state?.error) return;
    setShakeForm(true);
    const t = setTimeout(() => setShakeForm(false), 600);
    return () => clearTimeout(t);
  }, [state]);

  // Auto-close when user navigates away from login/protected pages
  useEffect(() => {
    const onLoginPage = pathname === "/login";
    const onProtectedPage = PROTECTED.some((p) => pathname === p || pathname.startsWith(`${p}/`));
    if (!onLoginPage && !onProtectedPage) {
      close(id);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Escape — only when this dialog is topmost
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isTop(id)) handleClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isTop]);

  function handleClose() {
    close(id);
    router.back();
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Authentication"
      className="fixed w-full max-w-lg bg-[#0a0a0b] border border-[#00F3FF]/20 shadow-[0_0_80px_rgba(0,243,255,0.10)] font-mono select-none"
      style={{
        ...dialogStyle,
        zIndex: zIndexOf(id),
        ...(shakeForm ? { animation: "glitch 0.1s ease infinite", borderColor: "rgba(255,64,64,0.4)" } : {}),
      }}
      onMouseDown={() => focus(id)}
    >
      {/* Title bar */}
      <div
        className={`bg-[#131315] border-b border-[#00F3FF]/10 px-4 py-2 flex items-center justify-between ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        onMouseDown={startMouse}
        onTouchStart={startTouch}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/40   border border-red-500/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 border border-yellow-500/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#00F3FF]/40  border border-[#00F3FF]/20 shadow-[0_0_4px_rgba(0,243,255,0.4)]" />
          </div>
          <span className="text-[10px] text-[#b9cacb]/50 tracking-widest select-none">
            auth_daemon@SYSTEM_OS:~
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[9px] text-[#b9cacb]/30 tracking-widest">PID:4892</span>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="text-[#b9cacb]/60 hover:text-white hover:bg-[#00F3FF]/15 p-1 transition-all leading-none"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      </div>

      {/* Terminal body */}
      <div className="px-5 pt-4 pb-5 space-y-1 text-[11px] leading-5 relative overflow-hidden">
        <div className="scanline-overlay absolute inset-0 pointer-events-none opacity-25" />
        <div className="relative z-10">
          {BOOT_LINES.slice(0, visibleLines).map((l, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-[#b9cacb]/30 shrink-0">{l.prefix}</span>
              <span className={l.color}>{l.text}</span>
            </div>
          ))}
          {!bootDone && visibleLines < BOOT_LINES.length && (
            <span className="inline-block w-2 h-3.5 bg-[#00F3FF]/80 animate-pulse align-text-bottom ml-0.5" />
          )}

          <div className={`transition-all duration-300 ${bootDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 pointer-events-none"}`}>
            <div className="border-t border-[#3a494b]/20 mt-3 pt-3">
              {state?.error && (
                <div className="flex items-center gap-2 mb-2.5 text-red-400">
                  <span className="shrink-0">[-]</span>
                  <span>ACCESS_DENIED: {state.error}</span>
                </div>
              )}
              <div className="text-[#b9cacb]/30 mb-2 text-[10px]">
                operator@SYSTEM_OS:~$ authenticate --secure
              </div>
              <form action={action} className="space-y-3">
                <div className="flex items-center gap-0">
                  <span className="text-[#00F3FF]/60 shrink-0 select-none">passphrase:&nbsp;</span>
                  <input
                    ref={inputRef}
                    name="passphrase"
                    type="password"
                    autoComplete="current-password"
                    spellCheck={false}
                    disabled={isPending}
                    className="flex-1 bg-transparent border-none outline-none text-[#e3fdff] tracking-[0.2em] caret-[#00F3FF] placeholder:text-[#b9cacb]/15 disabled:opacity-40"
                    placeholder="••••••••••••"
                    style={{ caretShape: "block" } as React.CSSProperties}
                  />
                </div>
                <div className="text-[#3a494b]/60">──────────────────────────────────────────</div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full text-left flex items-center justify-between text-[#00F3FF]/60 hover:text-[#00F3FF] hover:bg-[#00F3FF]/5 px-0 py-1 transition-colors group disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span>
                    {isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="text-[#00F3FF] animate-pulse">▮▮▮</span>
                        <span className="text-[#b9cacb]/60">Validating credentials...</span>
                      </span>
                    ) : (
                      <span>
                        <span className="text-[#00F3FF]/40 mr-2">[↵]</span>
                        <span className="tracking-widest">CONFIRM — ./authenticate --operator</span>
                      </span>
                    )}
                  </span>
                  {!isPending && (
                    <span className="text-[#00F3FF]/0 group-hover:text-[#00F3FF]/60 transition-colors">▶</span>
                  )}
                </button>
              </form>
            </div>
            <div className="border-t border-[#3a494b]/10 mt-4 pt-2 flex items-center justify-between">
              <span className="text-[9px] text-[#b9cacb]/20 tracking-widest">
                SEC_PROTO: ENCRYPTED_HANDSHAKE_v3
              </span>
              <span className="text-[9px] text-[#b9cacb]/20">
                {from ? `DEST: ${from}` : "S_ID: 99x_ALX"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
