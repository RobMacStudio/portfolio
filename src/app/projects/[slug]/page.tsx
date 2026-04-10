import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/strapi";
import { DEMO_PROJECTS } from "@/lib/demo-projects";
import { BlocksRenderer } from "@/components/BlocksRenderer";

const STATUS_COLOR = {
  active:   { dot: "bg-[#00F3FF] shadow-[0_0_6px_#00F3FF]", text: "text-[#00F3FF]",  border: "border-[#00F3FF]/30" },
  wip:      { dot: "bg-[#FE00FE] shadow-[0_0_6px_#FE00FE]", text: "text-[#FE00FE]",  border: "border-[#FE00FE]/30" },
  archived: { dot: "bg-[#b9cacb]",                            text: "text-[#b9cacb]",  border: "border-[#b9cacb]/30" },
};

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  let project = await getProjectBySlug(slug);
  let isDemo = false;

  if (!project) {
    const demo = DEMO_PROJECTS.find((p) => p.slug === slug);
    if (demo) { project = demo; isDemo = true; }
  }

  if (!project) notFound();

  const sc = STATUS_COLOR[project.status];

  return (
    <div className="p-6 md:p-8 w-full">

      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-1 font-mono text-xs text-[#00F3FF]/50">
          <span>SYSTEM_ROOT //</span>
          <Link href="/projects" className="hover:text-[#00F3FF]/80 transition-colors">PROJECTS</Link>
          <span>//</span>
          {isDemo && (
            <span className="px-1.5 py-0.5 border border-[#b9cacb]/20 text-[#b9cacb]/35 text-[8px] tracking-widest">
              DEMO
            </span>
          )}
        </div>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <h1 className="text-4xl md:text-5xl font-black font-headline text-[#e3fdff] tracking-tighter uppercase leading-none">
            {project.title}
          </h1>
          {/* Action buttons */}
          <div className="flex gap-2 shrink-0">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-[10px] px-3 py-2 border border-[#00F3FF]/25 text-[#00F3FF]/70 hover:border-[#00F3FF]/60 hover:bg-[#00F3FF]/8 hover:text-[#00F3FF] transition-all"
              >
                <span className="material-symbols-outlined text-sm">code</span>
                REPO
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-[10px] px-3 py-2 border border-[#FE00FE]/25 text-[#FE00FE]/70 hover:border-[#FE00FE]/60 hover:bg-[#FE00FE]/8 hover:text-[#FE00FE] transition-all"
              >
                <span className="material-symbols-outlined text-sm">open_in_new</span>
                LIVE
              </a>
            )}
          </div>
        </div>

        {/* Status / meta row */}
        <div className="flex items-center gap-3 flex-wrap mt-3">
          <span className={`flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 border ${sc.text} ${sc.border} bg-[#0e0e10]`}>
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${sc.dot} ${project.status !== "archived" ? "animate-pulse" : ""}`} />
            {project.status.toUpperCase()}
          </span>
          {project.year && (
            <span className="font-mono text-[10px] text-[#b9cacb]/50 border border-[#3a494b]/20 px-2.5 py-1">
              {project.year}
            </span>
          )}
          {project.author && (
            <span className="font-mono text-[10px] text-[#b9cacb]/40 border border-[#3a494b]/20 px-2.5 py-1">
              {project.author}
            </span>
          )}
        </div>
      </header>

      {/* ── Image ──────────────────────────────────────────────────── */}
      {project.imageUrl && (
        <div className="w-full aspect-video bg-[#0e0e10] border border-[#3a494b]/20 relative overflow-hidden mb-8 monitor-glow">
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            fill
            className="object-cover"
            priority
          />
          <div className="scanline-overlay absolute inset-0 pointer-events-none opacity-40" />
        </div>
      )}

      {/* ── Body grid ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Description */}
        <div className="lg:col-span-2 bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
          <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F3FF]" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">
              Project_Overview
            </span>
          </div>
          <div className="p-5">
            {project.descriptionBlocks ? (
              <BlocksRenderer blocks={project.descriptionBlocks} />
            ) : project.description ? (
              <p className="font-mono text-[12px] text-[#b9cacb]/80 leading-relaxed whitespace-pre-wrap">
                {project.description}
              </p>
            ) : (
              <p className="font-mono text-[10px] text-[#b9cacb]/30">—</p>
            )}
          </div>
        </div>

        {/* Tech stack */}
        <div className="bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
          <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FE00FE]" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">
              Tech_Stack
            </span>
          </div>
          <div className="p-4">
            {project.techStack.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[9px] uppercase px-2 py-1 bg-[#00F3FF]/5 border border-[#00F3FF]/20 text-[#00F3FF]/80 hover:bg-[#00F3FF]/10 hover:border-[#00F3FF]/40 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <p className="font-mono text-[10px] text-[#b9cacb]/30">—</p>
            )}
          </div>
        </div>

        {/* Meta panel */}
        <div className="lg:col-span-3 bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
          <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b9cacb]/40" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">
              Record_Metadata
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#3a494b]/10">
            {[
              { label: "ID",       value: isDemo ? "DEMO" : String(project.id) },
              { label: "Status",   value: project.status.toUpperCase() },
              { label: "Started",  value: project.startedAt ? project.startedAt.slice(0, 10) : "—" },
              { label: "Finished", value: project.finishedAt ? project.finishedAt.slice(0, 10) : "ONGOING" },
            ].map(({ label, value }) => (
              <div key={label} className="px-4 py-3">
                <div className="font-mono text-[8px] text-[#b9cacb]/35 tracking-widest uppercase mb-1">{label}</div>
                <div className="font-mono text-[11px] text-[#e3fdff]/70">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Back link ──────────────────────────────────────────────── */}
      <div className="mt-8 mb-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-[10px] text-[#b9cacb]/40 hover:text-[#00F3FF] transition-colors group"
        >
          <span className="material-symbols-outlined text-sm group-hover:-translate-x-0.5 transition-transform">
            arrow_back
          </span>
          BACK_TO_PROJECTS
        </Link>
      </div>
    </div>
  );
}
