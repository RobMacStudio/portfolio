"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project, ProjectStatus } from "@/types/project";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  active:   "text-[#00F3FF] border-[#00F3FF]/30",
  wip:      "text-[#FE00FE] border-[#FE00FE]/30",
  archived: "text-[#b9cacb] border-[#b9cacb]/30",
};

const STATUS_LABELS: Record<ProjectStatus, string> = {
  active:   "ACTIVE",
  wip:      "WIP",
  archived: "ARCHIVED",
};

interface ProjectCardProps {
  project: Project;
  isDemo?: boolean;
}

export function ProjectCard({ project, isDemo = false }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`bg-[#201f21] border transition-all duration-300 group monitor-glow flex flex-col cursor-pointer ${
        isDemo
          ? "border-[#b9cacb]/10 hover:border-[#b9cacb]/30 opacity-70 hover:opacity-90"
          : "border-[#3a494b]/20 hover:border-[#00F3FF]/40 hover:shadow-[0_0_20px_rgba(0,243,255,0.05)]"
      }`}
    >
      {/* Image */}
      <div className="aspect-video w-full bg-[#0e0e10] relative overflow-hidden">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            fill
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl text-[#3a494b] group-hover:text-[#3a494b]/70 transition-colors">
              code_blocks
            </span>
          </div>
        )}
        {/* Scanline on hover */}
        <div className="absolute inset-0 scanline-overlay opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none" />
        {/* Status badge */}
        <span
          className={`absolute top-2 right-2 text-[9px] font-mono px-2 py-0.5 border rounded-full bg-[#0e0e10]/80 ${STATUS_STYLES[project.status]}`}
        >
          {STATUS_LABELS[project.status]}
        </span>
        {/* Demo watermark */}
        {isDemo && (
          <span className="absolute top-2 left-2 text-[8px] font-mono px-1.5 py-0.5 border border-[#b9cacb]/20 bg-[#0e0e10]/80 text-[#b9cacb]/40 tracking-widest">
            DEMO
          </span>
        )}
        {/* View detail hint */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <span className="font-mono text-[9px] tracking-widest text-[#00F3FF]/70 bg-[#0e0e10]/80 px-2 py-1 border border-[#00F3FF]/20">
            VIEW_DETAILS →
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-sm font-black font-headline text-[#e3fdff] uppercase tracking-tighter leading-tight group-hover:text-[#00F3FF] transition-colors">
            {project.title}
          </h3>
          {project.year && (
            <span className="text-[9px] font-mono text-[#b9cacb]/60 ml-2 shrink-0">
              {project.year}
            </span>
          )}
        </div>

        <p className="text-[11px] text-[#b9cacb] leading-relaxed mb-3 flex-1 line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack tags */}
        {project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[8px] font-mono uppercase px-1.5 py-0.5 bg-[#00F3FF]/5 border border-[#00F3FF]/20 text-[#00F3FF]/80"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Actions — stop propagation so Link doesn't trigger */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#3a494b]/20">
          <div className="flex gap-1">
            {project.repoUrl && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(project.repoUrl!, "_blank", "noopener,noreferrer"); }}
                className="flex items-center space-x-1 text-[10px] font-mono text-[#00F3FF]/70 hover:text-[#00F3FF] hover:bg-[#00F3FF]/10 px-2 py-1 transition-all"
              >
                <span className="material-symbols-outlined text-xs">code</span>
                <span>REPO</span>
              </button>
            )}
            {project.liveUrl && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(project.liveUrl!, "_blank", "noopener,noreferrer"); }}
                className="flex items-center space-x-1 text-[10px] font-mono text-[#FE00FE]/70 hover:text-[#FE00FE] hover:bg-[#FE00FE]/10 px-2 py-1 transition-all"
              >
                <span className="material-symbols-outlined text-xs">open_in_new</span>
                <span>LIVE</span>
              </button>
            )}
          </div>
          <span className="font-mono text-[8px] text-[#b9cacb]/25 group-hover:text-[#00F3FF]/40 transition-colors tracking-widest">
            OPEN →
          </span>
        </div>
      </div>
    </Link>
  );
}
