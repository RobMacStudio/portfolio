"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { DEMO_PROJECTS } from "@/lib/demo-projects";
import type { Project } from "@/types/project";
import type { StrapiStatus } from "@/lib/strapi";

type Filter = "all" | "active" | "wip" | "archived";

const DEMO_PREF_KEY = "sys_show_demo_v1";

interface Props {
  strapiProjects: Project[];
  status: StrapiStatus;
}

export function ProjectsClient({ strapiProjects, status }: Props) {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Default: show demo if Strapi is down OR has 0 projects.
  // User can override via toggle stored in localStorage.
  const defaultShowDemo = !status.ok || strapiProjects.length === 0;

  const [showDemo, setShowDemo] = useState<boolean>(defaultShowDemo);
  const [demoInitialised, setDemoInitialised] = useState(false);

  // Read localStorage after hydration
  useEffect(() => {
    const stored = localStorage.getItem(DEMO_PREF_KEY);
    if (stored !== null) {
      setShowDemo(stored === "1");
    } else {
      setShowDemo(defaultShowDemo);
    }
    setDemoInitialised(true);
  }, [defaultShowDemo]);

  function toggleDemo(val: boolean) {
    setShowDemo(val);
    localStorage.setItem(DEMO_PREF_KEY, val ? "1" : "0");
  }

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    router.refresh();
    // Give Next.js a beat to re-fetch before clearing spinner
    setTimeout(() => setIsRefreshing(false), 1200);
  }, [router]);

  // Build displayed project list
  const allProjects: Array<{ project: Project; isDemo: boolean }> = [
    ...strapiProjects.map((p) => ({ project: p, isDemo: false })),
    ...(demoInitialised && showDemo
      ? DEMO_PROJECTS.map((p) => ({ project: p, isDemo: true }))
      : []),
  ];

  const filtered = allProjects.filter(({ project }) =>
    filter === "all" ? true : project.status === filter
  );

  const activeCount = allProjects.filter(({ project }) => project.status === "active").length;
  const wipCount    = allProjects.filter(({ project }) => project.status === "wip").length;
  const archCount   = allProjects.filter(({ project }) => project.status === "archived").length;

  const FILTERS: { value: Filter; label: string }[] = [
    { value: "all",      label: `ALL (${allProjects.length})` },
    { value: "active",   label: `ACTIVE (${activeCount})` },
    { value: "wip",      label: `WIP (${wipCount})` },
    { value: "archived", label: `ARCHIVED (${archCount})` },
  ];

  return (
    <div className="p-8 pb-4">

      {/* ── Header ────────────────────────────────────────────────────── */}
      <header className="mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <span className="text-xs font-mono text-[#00F3FF]/50">SYSTEM_ROOT //</span>
              <h1 className="text-4xl font-black font-headline text-[#e3fdff] tracking-tighter uppercase">
                Projects
              </h1>
            </div>
            <p className="text-[#b9cacb] font-label text-xs tracking-widest opacity-70">
              DATA_SOURCE: STRAPI_CMS // portfolio-projects
            </p>
          </div>

          {/* Right: refresh + demo toggle */}
          <div className="flex items-center gap-3 mt-1">
            {/* Demo toggle */}
            <label className="flex items-center gap-2 cursor-pointer group">
              <span className="font-mono text-[9px] text-[#b9cacb]/40 tracking-widest uppercase group-hover:text-[#b9cacb]/70 transition-colors select-none">
                Demo
              </span>
              <button
                role="switch"
                aria-checked={showDemo}
                onClick={() => toggleDemo(!showDemo)}
                className={`relative w-8 h-4 border transition-colors duration-200 ${
                  showDemo
                    ? "bg-[#b9cacb]/10 border-[#b9cacb]/30"
                    : "bg-[#1b1b1d] border-[#3a494b]/30"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-2.5 w-2.5 transition-all duration-200 ${
                    showDemo ? "left-[calc(100%-12px)] bg-[#b9cacb]/50" : "left-0.5 bg-[#3a494b]/50"
                  }`}
                />
              </button>
            </label>

            {/* Refresh */}
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              title="Refresh from Strapi"
              className="flex items-center gap-1.5 font-mono text-[9px] text-[#00F3FF]/40 hover:text-[#00F3FF] hover:bg-[#00F3FF]/5 px-2 py-1 border border-transparent hover:border-[#00F3FF]/20 transition-all disabled:opacity-30"
            >
              <span
                className={`material-symbols-outlined text-sm ${isRefreshing ? "animate-spin" : ""}`}
              >
                refresh
              </span>
              <span className="hidden sm:inline tracking-widest">REFRESH</span>
            </button>
          </div>
        </div>

        {/* ── Connection status banner ─────────────────────────────────── */}
        <div className={`mt-4 flex items-center gap-3 px-3 py-2 border font-mono text-[10px] ${
          status.ok
            ? "border-[#00F3FF]/15 bg-[#00F3FF]/3 text-[#00F3FF]/60"
            : "border-red-500/20 bg-red-500/5 text-red-400/70"
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${status.ok ? "bg-[#00F3FF] animate-pulse" : "bg-red-400"}`} />
          {status.ok ? (
            <span>
              STRAPI_CONNECTED //&nbsp;
              <span className="text-[#00F3FF]/40">{status.url}</span>
              &nbsp;//&nbsp;
              <span className="text-[#e3fdff]/50">{status.projectCount} project{status.projectCount !== 1 ? "s" : ""} loaded</span>
            </span>
          ) : (
            <span>
              STRAPI_UNREACHABLE //&nbsp;
              <span className="text-red-400/50">{status.error ?? `HTTP ${status.httpStatus}`}</span>
              {!status.tokenConfigured && (
                <span className="ml-3 text-yellow-400/60">// API_TOKEN not set in .env.local</span>
              )}
            </span>
          )}

          <span className="ml-auto text-[#b9cacb]/25 tracking-widest">
            {status.tokenConfigured ? "TOKEN_OK" : "NO_TOKEN"}
          </span>
        </div>

        {/* ── Filter chips + counts ─────────────────────────────────────── */}
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`font-mono text-[9px] tracking-widest px-2.5 py-1 border transition-all ${
                filter === value
                  ? "border-[#00F3FF]/50 bg-[#00F3FF]/10 text-[#00F3FF]"
                  : "border-[#3a494b]/20 text-[#b9cacb]/40 hover:border-[#3a494b]/50 hover:text-[#b9cacb]/70"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* ── Grid ──────────────────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <span className="material-symbols-outlined text-5xl text-[#3a494b] mb-4">
            code_blocks
          </span>
          <p className="font-mono text-[#b9cacb] text-sm tracking-widest">
            {allProjects.length === 0 ? "NO_RECORDS_FOUND" : "NO_MATCHES_FOR_FILTER"}
          </p>
          {allProjects.length === 0 && !status.ok && (
            <p className="font-mono text-[#b9cacb]/40 text-xs mt-2 tracking-widest">
              Enable demo projects or fix the Strapi connection
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(({ project, isDemo }) => (
            <ProjectCard key={`${isDemo ? "demo" : "live"}-${project.id}`} project={project} isDemo={isDemo} />
          ))}
        </div>
      )}
    </div>
  );
}
