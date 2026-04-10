"use client";

import { useEffect, useRef, useState } from "react";

interface LogEntry {
  id: number;
  ts: string;
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  source: string;
  msg: string;
}

const SOURCES = [
  "KERNEL", "NEURAL_LINK", "AUTH_DAEMON", "TLS_LAYER",
  "CMS_SYNC", "API_GATEWAY", "METRICS_AGENT", "LOG_ROUTER",
];

const POOL: Record<LogEntry["level"], string[]> = {
  INFO: [
    "Heartbeat received from node ALPHA_PRIMARY",
    "CMS feed sync completed — 0 delta",
    "Auth token refreshed for session 0x4F...B2A",
    "TLS handshake completed — cipher AES_256_GCM",
    "Metrics ingested via webhook — CPU 12% RAM 3.2 GB",
    "ISR revalidation triggered for /projects",
    "SSE client connected — streaming active",
    "Route guard passed — operator authenticated",
    "Neural link health-check OK — latency 0.4 ms",
  ],
  WARN: [
    "Memory pressure elevated — usage at 74%",
    "Auth attempt from unrecognised addr 192.168.1.104",
    "CMS sync delayed — upstream timeout, retrying in 30s",
    "Rate limit threshold approaching for /api/projects",
    "Certificate expiry in 14 days — renewal advised",
  ],
  ERROR: [
    "Failed to reach STRAPI_HOST — connection timed out",
    "Auth token validation rejected — token expired",
    "Disk write error on /var/log — sector fault",
  ],
  DEBUG: [
    "Scheduler tick #%N",
    "GC cycle complete — freed 64 MB",
    "Cache invalidated for /projects",
    "SSE frame dispatched — 1 client",
    "Connection pool rebalanced — 4 idle",
  ],
};

// Weighted level picker (INFO 60 %, WARN 20 %, DEBUG 15 %, ERROR 5 %)
const LEVEL_WEIGHTS: [LogEntry["level"], number][] = [
  ["INFO",  60],
  ["WARN",  20],
  ["DEBUG", 15],
  ["ERROR",  5],
];

function pickLevel(): LogEntry["level"] {
  const r = Math.random() * 100;
  let acc = 0;
  for (const [level, w] of LEVEL_WEIGHTS) {
    acc += w;
    if (r < acc) return level;
  }
  return "INFO";
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeEntry(id: number): LogEntry {
  const level = pickLevel();
  let msg = pick(POOL[level]);
  if (msg.includes("%N")) msg = msg.replace("%N", String(Math.floor(Math.random() * 99999)));
  return {
    id,
    ts: new Date().toLocaleTimeString("en-GB", { hour12: false }),
    level,
    source: pick(SOURCES),
    msg,
  };
}

// Seed with a few historical entries so the panel isn't empty on load
function seed(count: number): LogEntry[] {
  return Array.from({ length: count }, (_, i) => makeEntry(i));
}

const LEVEL_COLORS: Record<LogEntry["level"], string> = {
  INFO:  "text-[#00F3FF]/80",
  WARN:  "text-yellow-400",
  ERROR: "text-red-400",
  DEBUG: "text-[#b9cacb]/40",
};

const LEVEL_BG: Record<LogEntry["level"], string> = {
  INFO:  "bg-[#00F3FF]/5  border-[#00F3FF]/10",
  WARN:  "bg-yellow-400/5 border-yellow-400/10",
  ERROR: "bg-red-400/8    border-red-400/15",
  DEBUG: "bg-transparent  border-transparent",
};

export function LogStream() {
  const [entries, setEntries] = useState<LogEntry[]>(() => seed(12));
  const nextId = useRef(13);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    // Random interval between 1.2 s and 4 s
    const delay = 1200 + Math.random() * 2800;
    const id = setTimeout(() => {
      setEntries((prev) => {
        const next = [...prev, makeEntry(nextId.current++)];
        // Keep at most 200 lines
        return next.length > 200 ? next.slice(-200) : next;
      });
    }, delay);
    return () => clearTimeout(id);
  }, [entries, paused]);

  useEffect(() => {
    if (!paused) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries, paused]);

  return (
    <div className="bg-[#0a0a0b] border border-[#FE00FE]/15 flex flex-col min-h-0 monitor-glow overflow-hidden" style={{ minHeight: "400px" }}>
      {/* Title bar */}
      <div className="bg-[#1b1b1d] px-4 py-2 border-b border-[#FE00FE]/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full shadow-[0_0_5px_#FE00FE] ${
              paused ? "bg-yellow-400" : "bg-[#FE00FE] animate-pulse"
            }`}
          />
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#FE00FE] uppercase">
            LOG_STREAM // AGGREGATION_PIPELINE
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[9px] text-[#b9cacb]/30">
            {entries.length} entries
          </span>
          <button
            onClick={() => setPaused((p) => !p)}
            className={`font-mono text-[9px] tracking-widest transition-colors ${
              paused
                ? "text-yellow-400 hover:text-yellow-300"
                : "text-[#b9cacb]/40 hover:text-[#b9cacb]/80"
            }`}
          >
            {paused ? "[RESUME]" : "[PAUSE]"}
          </button>
        </div>
      </div>

      {/* Entries */}
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-magenta p-3 space-y-px relative">
        <div className="scanline-overlay absolute inset-0 pointer-events-none z-0 opacity-15" />
        <div className="relative z-10 space-y-px">
          {entries.map((e) => (
            <div
              key={e.id}
              className={`flex items-start gap-2 px-2 py-1 border-l-2 ${LEVEL_BG[e.level]} ${
                e.level === "INFO"  ? "border-l-[#00F3FF]/20" :
                e.level === "WARN"  ? "border-l-yellow-400/30" :
                e.level === "ERROR" ? "border-l-red-400/40" :
                "border-l-transparent"
              }`}
            >
              <span className="font-mono text-[9px] text-[#b9cacb]/30 shrink-0 mt-px w-[52px]">
                {e.ts}
              </span>
              <span
                className={`font-mono text-[9px] font-bold shrink-0 w-[38px] mt-px ${LEVEL_COLORS[e.level]}`}
              >
                {e.level}
              </span>
              <span className="font-mono text-[9px] text-[#b9cacb]/40 shrink-0 w-[88px] truncate mt-px">
                {e.source}
              </span>
              <span className="font-mono text-[10px] text-[#e3fdff]/70 leading-tight">
                {e.msg}
              </span>
            </div>
          ))}
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
