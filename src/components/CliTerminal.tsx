"use client";

import { useEffect, useRef, useState } from "react";
import { useSystemName } from "@/contexts/SystemNameContext";

interface Line {
  kind: "output" | "input" | "error" | "system";
  text: string;
}

function welcomeLines(sysName: string): Line[] {
  return [
    { kind: "system", text: `${sysName} // OPERATOR_CONSOLE // SECURE_CHANNEL` },
    { kind: "system", text: '──────────────────────────────────────────────────────' },
    { kind: "system", text: 'Type "help" for available commands.' },
  ];
}

function runCommand(raw: string, sysName: string): { lines: Line[]; clear?: true } {
  const parts = raw.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);

  const out = (...texts: string[]): Line[] =>
    texts.map((t) => ({ kind: "output" as const, text: t }));
  const err = (t: string): Line[] => [{ kind: "error" as const, text: t }];

  switch (cmd) {
    case "help":
      return {
        lines: out(
          "Available commands:",
          "  help               — show this message",
          "  whoami             — display current operator",
          "  status             — system status overview",
          "  ls [path]          — list directory contents",
          "  cat <file>         — display file contents",
          "  date               — current UTC timestamp",
          "  uptime             — system uptime",
          "  ping <host>        — connectivity check",
          "  echo <...args>     — echo arguments",
          "  clear              — clear terminal buffer",
          "  exit               — (disabled in this session)",
        ),
      };

    case "whoami":
      return {
        lines: out(
          "operator",
          "  clearance  : LEVEL_3 // ALPHA_SECTOR",
          `  session_id : ${new Date().toISOString().split("T")[0]}`,
          "  access     : SYSTEM_ROOT // GRANTED",
        ),
      };

    case "status":
      return {
        lines: out(
          `${sysName} STATUS REPORT:`,
          "  KERNEL      [STABLE   ]  ●",
          "  NEURAL_LINK [ONLINE   ]  ●",
          "  AUTH_DAEMON [ACTIVE   ]  ●",
          "  CMS_SYNC    [STREAMING]  ●",
          "  TLS_LAYER   [SECURED  ]  ●",
          "  LOG_STREAM  [BUFFERING]  ○",
        ),
      };

    case "ls": {
      const path = args[0] || "~";
      const dirs: Record<string, string[]> = {
        "~": ["bin/", "etc/", "home/", "var/", "sys/", ".config", ".neural_weights"],
        "/etc": ["auth.conf", "kernel.cfg", "neural.conf", "tls.pem"],
        "/var/log": ["auth.log", "system.log", "access.log", "neural.log"],
        "/home": ["operator/"],
      };
      const result = dirs[path] ?? [`ls: ${path}: No such file or directory`];
      return {
        lines: result.map((t) => ({
          kind: t.includes("No such") ? "error" : "output",
          text: t,
        })),
      };
    }

    case "cat": {
      const file = args[0];
      if (!file) return { lines: err("cat: missing file operand") };
      const files: Record<string, string[]> = {
        ".neural_weights": ["Permission denied: clearance level insufficient"],
        "/etc/auth.conf": [
          "# Auth Configuration",
          "AUTH_PROTOCOL=ENCRYPTED_HANDSHAKE_v3",
          "SESSION_TTL=604800",
          "MAX_ATTEMPTS=3",
          "OPERATOR_ACL=LEVEL_3",
        ],
        "/etc/kernel.cfg": [
          "# Kernel Configuration",
          "KERNEL_VERSION=2.0.1-stable",
          "NEURAL_LINK_ADDR=0x4F2BA21C",
          "LOG_LEVEL=INFO",
        ],
      };
      const content = files[file];
      if (!content) return { lines: err(`cat: ${file}: No such file or directory`) };
      return { lines: out(...content) };
    }

    case "date":
      return { lines: out(new Date().toUTCString()) };

    case "uptime": {
      const d = Math.floor(Math.random() * 30 + 1);
      const h = Math.floor(Math.random() * 24);
      const m = Math.floor(Math.random() * 60);
      const la = () => (Math.random() * 0.5).toFixed(2);
      return {
        lines: out(
          `up ${d} day${d > 1 ? "s" : ""}, ${h}:${String(m).padStart(2, "0")}, ` +
          `1 user, load average: ${la()}, ${la()}, ${la()}`,
        ),
      };
    }

    case "ping": {
      const host = args[0] || "localhost";
      const ms = () => (Math.random() * 5 + 0.1).toFixed(3);
      return {
        lines: out(
          `PING ${host}: 56 data bytes`,
          `64 bytes from ${host}: icmp_seq=0 ttl=64 time=${ms()} ms`,
          `64 bytes from ${host}: icmp_seq=1 ttl=64 time=${ms()} ms`,
          `64 bytes from ${host}: icmp_seq=2 ttl=64 time=${ms()} ms`,
          `--- ${host} ping statistics ---`,
          "3 packets transmitted, 3 received, 0% packet loss",
        ),
      };
    }

    case "echo":
      return { lines: out(args.join(" ")) };

    case "clear":
      return { lines: [], clear: true };

    case "exit":
      return {
        lines: out("Cannot exit. Terminal is persistent. Session expires in 7d."),
      };

    case "":
      return { lines: [] };

    default:
      return { lines: err(`-bash: ${cmd}: command not found`) };
  }
}

export function CliTerminal() {
  const { name: sysName, glitching: sysGlitch } = useSystemName();
  const [lines, setLines] = useState<Line[]>(() => welcomeLines(sysName));
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Re-roll welcome line when system name changes
  useEffect(() => {
    setLines((prev) => [
      ...welcomeLines(sysName),
      ...prev.slice(3),
    ]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sysName]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() && input !== "") return;
    const inputLine: Line = { kind: "input", text: input };
    const { lines: result, clear } = runCommand(input, sysName);
    if (clear) {
      setLines(welcomeLines(sysName));
    } else {
      setLines((prev) => [...prev, inputLine, ...result]);
    }
    setInput("");
  }

  return (
    <div
      className="bg-[#0a0a0b] border border-[#00F3FF]/15 flex flex-col min-h-0 monitor-glow overflow-hidden"
      style={{ minHeight: "400px" }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="bg-[#1b1b1d] px-4 py-2 border-b border-[#00F3FF]/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00F3FF] shadow-[0_0_5px_#00F3FF] animate-pulse" />
          <span className={`font-mono text-[10px] tracking-[0.2em] text-[#00F3FF] uppercase${sysGlitch ? " text-glitch-anim" : ""}`}>
            CLI_TERMINAL // operator@{sysName}
          </span>
        </div>
        <span className="font-mono text-[9px] text-[#b9cacb]/30">PID:1337</span>
      </div>

      {/* Output */}
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-cyan p-4 font-mono text-[11px] space-y-0.5 relative">
        <div className="scanline-overlay absolute inset-0 pointer-events-none z-0 opacity-20" />
        <div className="relative z-10">
          {lines.map((line, i) => (
            <div
              key={i}
              className={`leading-5 whitespace-pre-wrap break-all ${
                line.kind === "system"
                  ? "text-[#00F3FF]/50"
                  : line.kind === "input"
                  ? "text-[#e3fdff]"
                  : line.kind === "error"
                  ? "text-red-400"
                  : "text-[#b9cacb]/80"
              }`}
            >
              {line.kind === "input" && (
                <span className="text-[#00F3FF] select-none">operator@SYSTEM_OS:~$ </span>
              )}
              {line.text}
            </div>
          ))}
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Input line */}
      <form
        onSubmit={submit}
        className="border-t border-[#00F3FF]/10 px-4 py-2.5 flex items-center gap-2 shrink-0 bg-[#0e0e10]"
      >
        <span className="font-mono text-[10px] text-[#00F3FF] select-none shrink-0">
          operator@{sysName}:~$
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          className="flex-1 bg-transparent outline-none border-none font-mono text-[11px] text-[#e3fdff] caret-[#00F3FF] placeholder:text-[#b9cacb]/20"
          placeholder="type a command..."
          style={{ caretShape: "block" } as React.CSSProperties}
        />
      </form>
    </div>
  );
}
