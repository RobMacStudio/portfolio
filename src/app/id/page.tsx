import { SkillBar } from "@/components/SkillBar";
import { AvatarFrame } from "@/components/AvatarFrame";
import { TechNode } from "@/components/TechNode";
import { TerminalLog } from "@/components/TerminalLog";
import { BlocksRenderer } from "@/components/BlocksRenderer";
import { getPortfolioProfile, type ProfileMetadata } from "@/lib/strapi";

// ── Fallback data (used when Strapi has no metadata) ─────────────────────

const FB: Required<ProfileMetadata> = {
  skills: [
    { name: "Frontend (React / Next.js)", value: 92 },
    { name: "Backend (Node.js / Nest.js)", value: 85 },
    { name: "Type_System (TypeScript)",    value: 90 },
    { name: "Data_Layer (PostgreSQL)",     value: 78 },
    { name: "DevOps (Docker / CI/CD)",     value: 68 },
  ],
  techNodes: [
    { name: "TypeScript", icon: "terminal",  proficiency: 90 },
    { name: "Next.js",    icon: "layers",    proficiency: 90 },
    { name: "React",      icon: "widgets",   proficiency: 92 },
    { name: "Node.js",    icon: "dns",       proficiency: 85 },
    { name: "PostgreSQL", icon: "storage",   proficiency: 78 },
    { name: "Docker",     icon: "cloud",     proficiency: 68 },
    { name: "Tailwind",   icon: "brush",     proficiency: 95 },
    { name: "GraphQL",    icon: "hub",       proficiency: 72 },
  ],
  workedWith: [
    "TypeScript", "JavaScript", "PHP 7", "PHP 8",
    "Node.js 20", "Nest.js", "React 19", "Next.js 16",
    "Tailwind CSS", "shadcn/ui", "Radix UI",
    "PostgreSQL", "MySQL", "Redis",
    "Docker", "GitHub Actions", "REST", "GraphQL",
  ],
  softSkills: [
    "Confident", "Team Player", "Detail-oriented",
    "Fast Learner", "Self-organised", "Problem Solver",
  ],
  stats: [
    { label: "Years Active",     value: String(new Date().getFullYear() - 2019) + "+" },
    { label: "Stack",            value: "Full-Stack" },
    { label: "Timezone",         value: "UTC+1 (PL)" },
    { label: "Languages",        value: "PL / EN" },
    { label: "Open to Remote",   value: "Yes" },
    { label: "Available for",    value: "Contract / Full-time" },
  ],
  careerLog: [
    {
      timestamp: "2019.10.01 09:00:00",
      message: "INIT_SEQUENCE: CS studies commenced. High-affinity for web architectures, logical systems, and visual engineering detected.",
    },
    {
      timestamp: "2021.06.15 14:02:11",
      message: "CORE_UPGRADE: React + TypeScript integrated. First production deployments live. UI/UX neural patterns reaching optimal efficiency.",
    },
    {
      timestamp: "2022.09.01 16:22:05",
      message: "FULLSTACK_DEPLOY: Node.js, PostgreSQL, distributed systems mastered. Full-stack mission-critical workloads accepted.",
    },
    {
      timestamp: "2024.03.20 11:45:00",
      message: "CLOUD_SYNC: Docker, CI/CD pipelines, and infrastructure-as-code added to the arsenal. Zero-downtime deployments achieved.",
    },
    {
      timestamp: "SYSTEM_EVENT: ARCHITECT_LEVEL_99",
      message: '"The interface is the only truth in this machine. Build it without compromise."',
      variant: "critical" as const,
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────

export default async function IdentityPage() {
  const profile = await getPortfolioProfile();
  const m = profile?.metadata;

  const displayName = profile?.displayName ?? "Robert Maciuszonek";
  const role        = profile?.role        ?? "Full-Stack Developer";
  const email       = profile?.email       ?? "r.maciuszonek@gmail.com";
  const github      = profile?.github      ?? "https://github.com/rmaciuszonek";
  const linkedin    = profile?.linkedin    ?? null;
  const avatarUrl   = profile?.avatarUrl   ?? "/avatar.jpg";

  const skills     = m?.skills     ?? FB.skills;
  const techNodes  = m?.techNodes  ?? FB.techNodes;
  const workedWith = m?.workedWith ?? FB.workedWith;
  const softSkills = m?.softSkills ?? FB.softSkills;
  const stats      = m?.stats      ?? FB.stats;
  const careerLog  = m?.careerLog  ?? FB.careerLog;

  return (
    <div className="p-6 md:p-8 w-full">

      {/* ── Header ───────────────────────────────────────────────── */}
      <header className="mb-8 flex justify-between items-end flex-wrap gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <span className="text-xs font-mono text-[#00F3FF]/50">SYSTEM_ROOT //</span>
            <h1 className="text-4xl font-black font-headline text-[#e3fdff] tracking-tighter uppercase">
              Identity
            </h1>
          </div>
          <p className="text-[#b9cacb] font-label text-xs tracking-widest opacity-70">
            DATA_ARCHIVE_ID: 0x992_ARCH_PROTO_V2
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex">
            <div className="w-8 h-2 bg-[#e3fdff]" />
            <div className="w-8 h-2 bg-[#FE00FE]" />
            <div className="w-8 h-2 bg-[#3a494b]" />
          </div>
          <div className="text-[10px] font-mono text-[#00F3FF]/40 text-right">
            SYNC_STATUS: {profile ? "SYNCED" : "OFFLINE"}<br />
            SOURCE: {profile ? "STRAPI" : "FALLBACK"}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ── LEFT: Identity + contact ─────────────────────────── */}
        <section className="lg:col-span-4 flex flex-col gap-4">

          {/* Portrait + name + skill bars */}
          <div className="bg-[#2a2a2c] border border-[#3a494b]/30 p-6 relative overflow-hidden monitor-glow active-stream">
            <div className="scanline-overlay absolute inset-0 z-0 pointer-events-none" />

            <div className="relative mb-5 z-10">
              <AvatarFrame avatarUrl={avatarUrl} displayName={displayName} email={email} />
            </div>

            <div className="flex justify-between items-baseline border-b border-[#3a494b]/30 pb-2 mb-5 z-10 relative">
              <div>
                <h2 className="text-lg font-black font-headline text-[#e3fdff] glitch-hover cursor-default leading-tight">
                  {displayName}
                </h2>
                <p className="font-mono text-[10px] text-[#b9cacb]/50 mt-0.5">{role}</p>
              </div>
              <span className="text-[10px] font-mono text-[#FE00FE] px-2 py-0.5 border border-[#FE00FE]/30 rounded-full shrink-0 ml-2">
                ACTIVE
              </span>
            </div>

            <div className="space-y-4 z-10 relative">
              {skills.map((s) => (
                <SkillBar key={s.name} label={s.name} value={s.value} />
              ))}
            </div>
          </div>

          {/* Contact / links */}
          <div className="bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
            <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F3FF]" />
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">Contact_Links</span>
            </div>
            <div className="p-2 space-y-0.5">
              <a
                href={`mailto:${email}`}
                className="w-full text-left font-mono text-[11px] text-[#00F3FF]/70 hover:text-[#00F3FF] hover:bg-[#00F3FF]/8 px-3 py-2.5 transition-all group/btn flex items-center justify-between"
              >
                <span className="truncate">&gt; {email}</span>
                <span className="opacity-0 group-hover/btn:opacity-100 transition-opacity material-symbols-outlined text-base leading-none ml-2 shrink-0">mail</span>
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left font-mono text-[11px] text-[#00F3FF]/70 hover:text-[#00F3FF] hover:bg-[#00F3FF]/8 px-3 py-2.5 transition-all group/btn flex items-center justify-between"
              >
                <span>&gt; github.com/rmaciuszonek</span>
                <span className="opacity-0 group-hover/btn:opacity-100 transition-opacity material-symbols-outlined text-base leading-none ml-2 shrink-0">open_in_new</span>
              </a>
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left font-mono text-[11px] text-[#00F3FF]/70 hover:text-[#00F3FF] hover:bg-[#00F3FF]/8 px-3 py-2.5 transition-all group/btn flex items-center justify-between"
                >
                  <span>&gt; linkedin</span>
                  <span className="opacity-0 group-hover/btn:opacity-100 transition-opacity material-symbols-outlined text-base leading-none ml-2 shrink-0">open_in_new</span>
                </a>
              )}
              <a
                href="/resume.pdf"
                download
                className="w-full text-left font-mono text-[11px] text-[#FE00FE]/70 hover:text-[#FE00FE] hover:bg-[#FE00FE]/8 px-3 py-2.5 transition-all group/btn flex items-center justify-between"
              >
                <span>&gt; cat resume.pdf --download</span>
                <span className="opacity-0 group-hover/btn:opacity-100 transition-opacity material-symbols-outlined text-base leading-none ml-2 shrink-0">download</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── RIGHT: Operational data ──────────────────────────── */}
        <section className="lg:col-span-8 flex flex-col gap-6">

          {/* System stats — moved here */}
          <div className="bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
            <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b9cacb]/40" />
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">System_Stats</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-[#3a494b]/10">
              {stats.map(({ label, value }) => (
                <div key={label} className="px-4 py-3">
                  <div className="font-mono text-[8px] text-[#b9cacb]/35 tracking-widest uppercase mb-0.5">{label}</div>
                  <div className="font-mono text-[12px] text-[#00F3FF]/80 font-bold">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bio — Strapi Blocks */}
          {profile?.bio && (
            <div className="bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
              <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F3FF]" />
                <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">About_Operator</span>
              </div>
              <div className="p-5">
                <BlocksRenderer blocks={profile.bio} />
              </div>
            </div>
          )}

          {/* Career log */}
          <div className="bg-[#0e0e10] border border-[#3a494b]/20 flex flex-col monitor-glow active-stream">
            <div className="bg-[#2a2a2c] px-4 py-2 flex items-center justify-between border-b border-[#3a494b]/20 shrink-0">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-[#00F3FF]/40" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#b9cacb]">
                  System_Console // Career_Archive.log
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#00F3FF]/60">ENCODING: UTF-8_ENCRYPTED</span>
            </div>
            <TerminalLog entries={careerLog} />
          </div>

          {/* Soft skills */}
          {softSkills.length > 0 && (
            <div className="bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
              <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FE00FE]" />
                <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">Soft_Skills</span>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[10px] px-3 py-1.5 border border-[#FE00FE]/20 bg-[#FE00FE]/5 text-[#FE00FE]/70 hover:border-[#FE00FE]/50 hover:bg-[#FE00FE]/10 hover:text-[#FE00FE] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Worked with */}
          {workedWith.length > 0 && (
            <div className="bg-[#1b1b1d] border border-[#3a494b]/20 monitor-glow">
              <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F3FF]/60" />
                <span className="font-mono text-[10px] tracking-widest uppercase text-[#b9cacb]">Worked_With</span>
                <span className="ml-auto font-mono text-[9px] text-[#b9cacb]/30">{workedWith.length}_ENTRIES</span>
              </div>
              <div className="p-4 flex flex-wrap gap-1.5">
                {workedWith.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[9px] uppercase px-2 py-1 bg-[#00F3FF]/5 border border-[#00F3FF]/15 text-[#00F3FF]/60 hover:bg-[#00F3FF]/10 hover:border-[#00F3FF]/35 hover:text-[#00F3FF]/90 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tech matrix */}
          {techNodes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="text-[10px] font-mono tracking-[0.4em] text-[#00F3FF]/60 uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#FE00FE] animate-pulse inline-block" />
                  Deployed_Tech_Matrix
                </h3>
                <span className="text-[8px] font-mono text-[#b9cacb]">
                  {techNodes.length}_NODES_DETECTED
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {techNodes.map((tech) => (
                  <TechNode key={tech.name} label={tech.name} icon={tech.icon} proficiency={tech.proficiency} />
                ))}
              </div>
            </div>
          )}

        </section>
      </div>
    </div>
  );
}
