import Link from "next/link";
import { getProjects } from "@/lib/strapi";
import { getLatestCommit } from "@/lib/github-store";

const QUICK_LINKS = [
  { href: "/id", label: "Identity", icon: "person", desc: "Personnel file & skill matrix" },
  { href: "/projects", label: "Projects", icon: "code_blocks", desc: "Live project registry" },
  { href: "/system", label: "System", icon: "terminal", desc: "CLI console & live log stream", locked: true },
];

const SYSTEM_NODES = [
  { label: "KERNEL", status: "STABLE", color: "#00F3FF" },
  { label: "NEURAL_LINK", status: "ONLINE", color: "#00F3FF" },
  { label: "AUTH_DAEMON", status: "ACTIVE", color: "#00F3FF" },
  { label: "CMS_SYNC", status: "STREAMING", color: "#FE00FE" },
  { label: "TLS_LAYER", status: "SECURED", color: "#00F3FF" },
  { label: "LOG_STREAM", status: "BUFFERING", color: "#b9cacb" },
];

export default async function DashboardPage() {
  const projects = await getProjects();
  const latestCommit = getLatestCommit();
  const recentProjects = projects.slice(0, 3);
  const activeCount = projects.filter((p) => p.status === "active").length;
  const wipCount = projects.filter((p) => p.status === "wip").length;

  return (
    <div className="p-8 pb-4">
      {/* Header */}
      <header className="mb-8 flex justify-between items-end">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <span className="text-xs font-mono text-[#00F3FF]/50">SYSTEM_ROOT //</span>
            <h1 className="text-4xl font-black font-headline text-[#e3fdff] tracking-tighter uppercase">
              Dashboard
            </h1>
          </div>
          <p className="text-[#b9cacb] font-label text-xs tracking-widest opacity-70">
            OPERATOR_VIEW // ALL_SYSTEMS_NOMINAL
          </p>
        </div>
        <div className="text-[10px] font-mono text-[#00F3FF]/40 text-right">
          NODE: ALPHA_PRIMARY<br />
          UPTIME: 99.97%
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ── Col 1: System status + quick nav ─────────────────────── */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* System node status */}
          <div className="bg-[#2a2a2c] border border-[#3a494b]/30 monitor-glow active-stream relative overflow-hidden">
            <div className="scanline-overlay absolute inset-0 pointer-events-none z-0" />
            <div className="bg-[#1b1b1d] px-4 py-2 flex items-center justify-between border-b border-[#3a494b]/20 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00F3FF] animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#b9cacb]">
                  System_Status
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#00F3FF]/50">LIVE</span>
            </div>
            <div className="p-4 space-y-2 relative z-10">
              {SYSTEM_NODES.map(({ label, status, color }) => (
                <div key={label} className="flex items-center justify-between group hover:bg-[#00F3FF]/5 px-2 py-1 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full animate-pulse" style={{ background: color }} />
                    <span className="text-[10px] font-mono text-[#b9cacb] tracking-widest">{label}</span>
                  </div>
                  <span className="text-[9px] font-mono" style={{ color }}>{status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick navigation */}
          <div className="bg-[#201f21] border border-[#3a494b]/20 monitor-glow">
            <div className="bg-[#1b1b1d] px-4 py-2 flex items-center gap-2 border-b border-[#3a494b]/20">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FE00FE]" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#b9cacb]">
                Quick_Access
              </span>
            </div>
            <div className="p-3 space-y-2">
              {QUICK_LINKS.map(({ href, label, icon, desc, locked }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 p-3 border border-[#3a494b]/10 hover:border-[#00F3FF]/30 hover:bg-[#00F3FF]/5 transition-all group"
                >
                  <span className="material-symbols-outlined text-xl text-[#00F3FF]/60 group-hover:text-[#00F3FF] transition-colors shrink-0">
                    {icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-headline uppercase tracking-widest text-[#e3fdff]/80 group-hover:text-[#e3fdff]">
                        {label}
                      </span>
                      {locked && (
                        <span className="material-symbols-outlined text-xs text-[#b9cacb]/40">lock</span>
                      )}
                    </div>
                    <p className="text-[9px] font-mono text-[#b9cacb]/50 truncate">{desc}</p>
                  </div>
                  <span className="material-symbols-outlined text-sm text-[#00F3FF]/30 group-hover:text-[#00F3FF]/80 transition-colors">
                    chevron_right
                  </span>
                </Link>
              ))}
            </div>
          </div>
          {/* GitHub activity — only shown after first webhook push */}
          {latestCommit && (
            <div className="bg-[#201f21] border border-[#3a494b]/20 monitor-glow">
              <div className="bg-[#1b1b1d] px-4 py-2 flex items-center gap-2 border-b border-[#3a494b]/20">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b26fff]" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#b9cacb]">
                  Recent_Push
                </span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] bg-[#b26fff]/10 border border-[#b26fff]/20 text-[#b26fff] px-1.5 py-0.5">
                    {latestCommit.sha}
                  </span>
                  <span className="font-mono text-[9px] text-[#b9cacb]/50 truncate">
                    {latestCommit.repo}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-[#e3fdff]/80 leading-relaxed line-clamp-2">
                  {latestCommit.message}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-mono text-[9px] text-[#b9cacb]/50">
                    {latestCommit.author}
                  </span>
                  <span className="font-mono text-[9px] text-[#b9cacb]/40">
                    {new Date(latestCommit.pushedAt).toLocaleString("en-GB", {
                      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Col 2: Projects overview + stats ──────────────────────── */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* Project stats row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total_Projects", value: projects.length, color: "#00F3FF", icon: "grid_view" },
              { label: "Active_Nodes", value: activeCount, color: "#00F3FF", icon: "radio_button_checked" },
              { label: "In_Progress", value: wipCount, color: "#FE00FE", icon: "pending" },
            ].map(({ label, value, color, icon }) => (
              <div key={label} className="bg-[#2a2a2c] border border-[#3a494b]/20 p-4 hover:border-[#00F3FF]/30 transition-all group monitor-glow">
                <div className="flex items-start justify-between mb-3">
                  <span className="material-symbols-outlined text-xl" style={{ color }}>{icon}</span>
                  <span className="text-[9px] font-mono text-[#b9cacb]/40 tracking-widest uppercase">{label}</span>
                </div>
                <div className="text-3xl font-black font-headline" style={{ color }}>
                  {String(value).padStart(2, "0")}
                </div>
                <div className="mt-2 h-px w-full bg-[#3a494b]/30">
                  <div
                    className="h-full transition-all duration-1000"
                    style={{
                      width: projects.length > 0 ? `${(value / projects.length) * 100}%` : "0%",
                      background: color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Recent projects */}
          <div className="bg-[#0e0e10] border border-[#3a494b]/20 monitor-glow active-stream flex-1">
            <div className="bg-[#2a2a2c] px-4 py-2 flex items-center justify-between border-b border-[#3a494b]/20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00F3FF]/40" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#b9cacb]">
                  Recent_Projects // CMS_FEED
                </span>
              </div>
              <Link
                href="/projects"
                className="text-[9px] font-mono text-[#00F3FF]/60 hover:text-[#00F3FF] transition-colors flex items-center gap-1"
              >
                VIEW_ALL
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </Link>
            </div>

            {recentProjects.length === 0 ? (
              <div className="p-8 text-center">
                <span className="material-symbols-outlined text-4xl text-[#3a494b] block mb-3">
                  cloud_off
                </span>
                <p className="font-mono text-[10px] text-[#b9cacb]/50 tracking-widest">
                  CMS_FEED_OFFLINE // STRAPI_UNREACHABLE
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#3a494b]/10">
                {recentProjects.map((p) => (
                  <div
                    key={p.id}
                    className="px-4 py-3 flex items-start gap-4 hover:bg-[#00F3FF]/5 transition-colors group cursor-default"
                  >
                    {/* Status dot */}
                    <div className="mt-1 shrink-0">
                      <span
                        className={`w-1.5 h-1.5 rounded-full block ${
                          p.status === "active"
                            ? "bg-[#00F3FF] animate-pulse"
                            : p.status === "wip"
                            ? "bg-[#FE00FE] animate-pulse"
                            : "bg-[#b9cacb]"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-0.5">
                        <span className="text-[11px] font-headline uppercase tracking-widest text-[#e3fdff]/90 group-hover:text-[#00F3FF] transition-colors">
                          {p.title}
                        </span>
                        {p.year && (
                          <span className="text-[9px] font-mono text-[#b9cacb]/40">{p.year}</span>
                        )}
                      </div>
                      <p className="text-[10px] font-mono text-[#b9cacb]/60 truncate">{p.description}</p>
                      <div className="flex gap-1 mt-1.5 flex-wrap">
                        {p.techStack.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-[8px] font-mono px-1.5 py-0.5 bg-[#00F3FF]/5 border border-[#00F3FF]/15 text-[#00F3FF]/70"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0 items-center">
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[9px] font-mono text-[#b9cacb]/40 hover:text-[#00F3FF] transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">code</span>
                        </a>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[9px] font-mono text-[#b9cacb]/40 hover:text-[#FE00FE] transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
