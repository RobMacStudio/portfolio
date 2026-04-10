"use client";

import { useEffect, useState, useCallback } from "react";
import { logout } from "@/app/login/actions";
import type { StrapiStatus } from "@/lib/strapi";

// ── Preference keys stored in localStorage ────────────────────────────────
const PREFS_KEY = "sys_prefs_v1";

interface Prefs {
  scanlines: boolean;
  glowEffects: boolean;
  pageTransitions: boolean;
  terminalSound: boolean; // placeholder — no sound engine yet
  compactMode: boolean;
}

const DEFAULT_PREFS: Prefs = {
  scanlines: true,
  glowEffects: true,
  pageTransitions: true,
  terminalSound: false,
  compactMode: false,
};

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

// ── Sub-components ────────────────────────────────────────────────────────

function SectionHeader({ label, status }: { label: string; status?: string }) {
  return (
    <div className="bg-[#1b1b1d] px-4 py-2 flex items-center justify-between border-b border-[#3a494b]/20">
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-[#00F3FF]" />
        <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">
          {label}
        </span>
      </div>
      {status && (
        <span className="font-mono text-[9px] text-[#00F3FF]/50">{status}</span>
      )}
    </div>
  );
}

function StatusRow({
  label,
  value,
  ok,
}: {
  label: string;
  value: string;
  ok?: boolean;
}) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#3a494b]/10 last:border-0 group hover:bg-[#00F3FF]/3 transition-colors">
      <span className="font-mono text-[10px] text-[#b9cacb]/50 tracking-widest uppercase">
        {label}
      </span>
      <div className="flex items-center gap-2">
        {ok !== undefined && (
          <span
            className={`w-1.5 h-1.5 rounded-full ${ok ? "bg-[#00F3FF]" : "bg-red-400"}`}
          />
        )}
        <span
          className={`font-mono text-[10px] ${
            ok === false ? "text-red-400" : "text-[#e3fdff]/70"
          }`}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

function Toggle({
  label,
  sublabel,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  sublabel?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label
      className={`flex items-center justify-between px-4 py-3 border-b border-[#3a494b]/10 last:border-0 transition-colors ${
        disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer hover:bg-[#00F3FF]/3"
      }`}
    >
      <div>
        <div className="font-mono text-[10px] text-[#e3fdff]/80 tracking-widest uppercase">
          {label}
        </div>
        {sublabel && (
          <div className="font-mono text-[9px] text-[#b9cacb]/35 mt-0.5">{sublabel}</div>
        )}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative w-10 h-5 shrink-0 transition-colors duration-200 border ${
          checked
            ? "bg-[#00F3FF]/15 border-[#00F3FF]/40 shadow-[0_0_8px_rgba(0,243,255,0.2)]"
            : "bg-[#1b1b1d] border-[#3a494b]/30"
        }`}
      >
        <span
          className={`absolute top-0.5 h-3.5 w-3.5 transition-all duration-200 ${
            checked ? "left-[calc(100%-18px)] bg-[#00F3FF]" : "left-0.5 bg-[#b9cacb]/30"
          }`}
          style={checked ? { boxShadow: "0 0 5px rgba(0,243,255,0.7)" } : {}}
        />
      </button>
    </label>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

interface Props {
  sessionActive: boolean;
  strapiUrl: string;
  strapiTokenSet: boolean;
  authPassphraseSet: boolean;
}

export function SettingsClient({
  sessionActive,
  strapiUrl,
  strapiTokenSet,
  authPassphraseSet,
}: Props) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [saved, setSaved] = useState(false);
  const [buildTime] = useState(() => new Date().toISOString());

  // Live Strapi status check
  const [strapiLive, setStrapiLive] = useState<StrapiStatus | null>(null);
  const [strapiChecking, setStrapiChecking] = useState(false);

  const checkStrapi = useCallback(async () => {
    setStrapiChecking(true);
    try {
      const res = await fetch("/api/strapi/status", { cache: "no-store" });
      if (res.ok) setStrapiLive(await res.json());
    } catch { /* ignore */ }
    setStrapiChecking(false);
  }, []);

  useEffect(() => { checkStrapi(); }, [checkStrapi]);

  // Load from localStorage after hydration
  useEffect(() => {
    setPrefs(loadPrefs());
  }, []);

  function updatePref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
    setPrefs((p) => {
      const next = { ...p, [key]: value };
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  function resetPrefs() {
    setPrefs(DEFAULT_PREFS);
    try { localStorage.removeItem(PREFS_KEY); } catch { /* ignore */ }
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center space-x-3 mb-1">
          <span className="text-xs font-mono text-[#00F3FF]/50">SYSTEM_ROOT //</span>
          <h1 className="text-4xl font-black font-headline text-[#e3fdff] tracking-tighter uppercase">
            Settings
          </h1>
        </div>
        <p className="text-[#b9cacb] font-label text-xs tracking-widest opacity-70">
          OPERATOR_CONFIG // SYSTEM_OS_v2.0
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── Operator Preferences ─────────────────────────────────────── */}
        <div className="bg-[#201f21] border border-[#3a494b]/20 monitor-glow">
          <SectionHeader
            label="Operator_Preferences"
            status={saved ? "SAVED ✓" : "LOCAL_STORAGE"}
          />
          <div>
            <Toggle
              label="Scanline_Overlay"
              sublabel="CRT scanline texture on panels"
              checked={prefs.scanlines}
              onChange={(v) => updatePref("scanlines", v)}
            />
            <Toggle
              label="Glow_Effects"
              sublabel="Neon glow on borders and elements"
              checked={prefs.glowEffects}
              onChange={(v) => updatePref("glowEffects", v)}
            />
            <Toggle
              label="Page_Transitions"
              sublabel="Fade+slide animation between routes"
              checked={prefs.pageTransitions}
              onChange={(v) => updatePref("pageTransitions", v)}
            />
            <Toggle
              label="Compact_Mode"
              sublabel="Reduce padding across all panels"
              checked={prefs.compactMode}
              onChange={(v) => updatePref("compactMode", v)}
            />
            <Toggle
              label="Terminal_Sound"
              sublabel="Keyclick audio (not yet implemented)"
              checked={prefs.terminalSound}
              onChange={(v) => updatePref("terminalSound", v)}
              disabled
            />
          </div>
          <div className="px-4 py-2.5 border-t border-[#3a494b]/20 flex justify-end">
            <button
              onClick={resetPrefs}
              className="font-mono text-[9px] text-[#b9cacb]/35 hover:text-red-400/70 transition-colors tracking-widest"
            >
              RESET_TO_DEFAULTS
            </button>
          </div>
        </div>

        {/* ── Session Info ─────────────────────────────────────────────── */}
        <div className="bg-[#201f21] border border-[#3a494b]/20 monitor-glow">
          <SectionHeader label="Session_Info" />
          <div>
            <StatusRow
              label="Auth_Status"
              value={sessionActive ? "AUTHENTICATED" : "UNAUTHENTICATED"}
              ok={sessionActive}
            />
            <StatusRow label="Operator" value="COMMANDER // LVL_99" ok={true} />
            <StatusRow label="Session_ID" value="0x4F...B2A" ok={true} />
            <StatusRow label="Clearance" value="LEVEL_3 // ALPHA_SECTOR" ok={true} />
            <StatusRow label="Cookie_TTL" value="7 days // httpOnly" ok={true} />
          </div>
          <div className="px-4 py-3 border-t border-[#3a494b]/20">
            <form action={logout}>
              <button
                type="submit"
                className="w-full font-mono text-[10px] px-3 py-2 border border-red-500/20 text-red-400/60 hover:border-red-500/50 hover:bg-red-500/5 hover:text-red-400 transition-all text-left flex items-center justify-between group"
              >
                <span>&gt; ./logout --flush-session</span>
                <span className="material-symbols-outlined text-sm opacity-40 group-hover:opacity-100 transition-opacity">
                  logout
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* ── CMS Connection ───────────────────────────────────────────── */}
        <div className={`bg-[#201f21] border monitor-glow transition-colors ${
          strapiLive === null
            ? "border-[#3a494b]/20"
            : strapiLive.ok
            ? "border-[#00F3FF]/20"
            : "border-red-500/25"
        }`}>
          <SectionHeader
            label="CMS_Connection"
            status={
              strapiChecking ? "CHECKING..." :
              strapiLive === null ? "STRAPI_v4" :
              strapiLive.ok ? "● CONNECTED" : "✕ UNREACHABLE"
            }
          />
          {/* Live connection indicator */}
          {strapiLive !== null && (
            <div className={`mx-4 mt-3 mb-1 flex items-center gap-2 px-3 py-2 border font-mono text-[9px] ${
              strapiLive.ok
                ? "border-[#00F3FF]/15 bg-[#00F3FF]/3 text-[#00F3FF]/70"
                : "border-red-500/20 bg-red-500/5 text-red-400/70"
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${strapiLive.ok ? "bg-[#00F3FF] animate-pulse" : "bg-red-400"}`} />
              {strapiLive.ok
                ? `STRAPI OK — ${strapiLive.projectCount} project${strapiLive.projectCount !== 1 ? "s" : ""} in collection`
                : `FAILED — ${strapiLive.error ?? `HTTP ${strapiLive.httpStatus}`}`
              }
            </div>
          )}
          <div>
            <StatusRow
              label="Endpoint"
              value={strapiUrl}
              ok={strapiLive?.ok}
            />
            <StatusRow
              label="API_Token"
              value={strapiTokenSet ? "SET (server-side)" : "NOT SET"}
              ok={strapiTokenSet}
            />
            <StatusRow
              label="HTTP_Status"
              value={
                strapiChecking ? "checking…" :
                strapiLive === null ? "—" :
                String(strapiLive.httpStatus ?? "timeout")
              }
              ok={strapiLive?.ok}
            />
            <StatusRow label="Collection"   value="portfolio-projects" ok={true} />
            <StatusRow label="ISR_Revalidate" value="60 seconds"        ok={true} />
          </div>
          <div className="px-4 py-2.5 border-t border-[#3a494b]/20 flex justify-end">
            <button
              onClick={checkStrapi}
              disabled={strapiChecking}
              className="flex items-center gap-1.5 font-mono text-[9px] text-[#00F3FF]/40 hover:text-[#00F3FF] transition-colors disabled:opacity-30 tracking-widest"
            >
              <span className={`material-symbols-outlined text-sm ${strapiChecking ? "animate-spin" : ""}`}>
                refresh
              </span>
              {strapiChecking ? "CHECKING..." : "CHECK_CONNECTION"}
            </button>
          </div>
        </div>

        {/* ── System Info ──────────────────────────────────────────────── */}
        <div className="bg-[#201f21] border border-[#3a494b]/20 monitor-glow">
          <SectionHeader label="System_Info" />
          <div>
            <StatusRow label="OS_Version" value="SYSTEM_OS_v2.0" ok={true} />
            <StatusRow label="Framework" value="Next.js 16 // App Router" ok={true} />
            <StatusRow label="Runtime" value="Node.js 20 // Turbopack" ok={true} />
            <StatusRow label="Auth_Passphrase" value={authPassphraseSet ? "SET (env)" : "FALLBACK: VANGUARD"} ok={authPassphraseSet} />
            <StatusRow
              label="Build_Ref"
              value={buildTime.slice(0, 19).replace("T", " ")}
              ok={true}
            />
          </div>
        </div>

        {/* ── Webhook Endpoints ────────────────────────────────────────── */}
        <div className="bg-[#201f21] border border-[#3a494b]/20 monitor-glow lg:col-span-2">
          <SectionHeader label="Webhook_Endpoints" status="READ_ONLY" />
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#3a494b]/10">
            {[
              {
                path: "/api/webhook/metrics",
                method: "POST",
                desc: "Push CPU/RAM stats from a monitoring agent. Body: { cpu, ram, ramUsedGb, ramTotalGb }",
                color: "text-[#00F3FF]",
              },
              {
                path: "/api/webhook/strapi",
                method: "POST",
                desc: "Called by Strapi on content events. Busts ISR cache for / and /projects.",
                color: "text-[#FE00FE]",
              },
              {
                path: "/api/webhook/github",
                method: "POST",
                desc: "Receives GitHub push events. Stores latest commit — shown on Dashboard.",
                color: "text-[#b26fff]",
              },
            ].map(({ path, method, desc, color }) => (
              <div key={path} className="p-4 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[8px] bg-[#00F3FF]/10 text-[#00F3FF]/70 px-1.5 py-0.5">
                    {method}
                  </span>
                  <span className={`font-mono text-[10px] ${color}`}>{path}</span>
                </div>
                <p className="font-mono text-[9px] text-[#b9cacb]/45 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
