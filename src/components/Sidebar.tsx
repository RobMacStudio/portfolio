"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: "dashboard" },
  { href: "/id", label: "Identity", icon: "person" },
  { href: "/projects", label: "Projects", icon: "code_blocks" },
  { href: "/system", label: "System", icon: "terminal", locked: true },
];

export function Sidebar({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside className={`hidden md:flex fixed left-0 top-0 h-full flex-col z-40 bg-[#1b1b1d] w-64 shadow-[5px_0_15px_rgba(0,0,0,0.5)] pt-20 border-r border-[#3a494b]/10 ${className}`}>
      {/* User identity block */}
      <div className="px-6 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-[#0e0e10] border border-[#00f3ff]/30 shrink-0 flex items-center justify-center group cursor-crosshair relative overflow-hidden">
            <div className="absolute inset-0 bg-[#00F3FF]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="font-headline font-black text-lg text-[#00F3FF] leading-none select-none z-10">
              CM
            </span>
          </div>
          <div>
            <h3 className="text-lg font-black text-[#FE00FE] font-headline tracking-widest leading-none">
              COMMANDER
            </h3>
            <p className="text-[10px] text-[#b9cacb] font-label tracking-widest">
              LVL 99 ARCHITECT
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow">
        {NAV_ITEMS.map(({ href, label, icon, locked }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-between py-4 px-6 font-headline text-sm tracking-widest transition-all duration-200 border-l-4 ${
                active
                  ? "bg-[#00F3FF]/10 text-[#00F3FF] border-[#00F3FF]"
                  : "text-[#fdf6ff]/60 hover:bg-[#00F3FF]/10 hover:text-[#e3fdff] border-transparent"
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="material-symbols-outlined text-xl">{icon}</span>
                <span>{label}</span>
              </div>
              {locked && (
                <span
                  className="material-symbols-outlined text-sm text-[#b9cacb]/40"
                  title="Requires authentication"
                >
                  lock
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Active session badge */}
      <div className="mt-auto pb-20 px-6">
        <div className="bg-[#0e0e10] p-3 border border-[#3a494b]/20">
          <p className="text-[10px] font-mono text-[#00F3FF]/60 mb-1 tracking-tighter uppercase">
            Active Session
          </p>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-mono text-[#e5e1e4]/80">0x4F...B2A</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
