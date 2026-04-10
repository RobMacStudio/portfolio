"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface BottomNavProps {
  onOpenSystemMenu: () => void;
  className?: string;
}

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: "dashboard" },
  { href: "/id", label: "ID", icon: "person" },
  { href: "/projects", label: "Projects", icon: "code_blocks" },
  { href: "/system", label: "System", icon: "terminal", locked: true },
];

export function BottomNav({ onOpenSystemMenu, className = "" }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#131315]/95 backdrop-blur-md border-t border-[#00F3FF]/15 shadow-[0_-4px_20px_rgba(0,243,255,0.06)] ${className}`}>
      <div className="flex items-stretch h-16">
        {NAV_ITEMS.map(({ href, label, icon, locked }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center gap-1 transition-all duration-150 relative ${
                active
                  ? "text-[#00F3FF]"
                  : "text-[#b9cacb]/40 hover:text-[#b9cacb]/80 active:text-[#00F3FF]"
              }`}
            >
              {/* Active indicator bar */}
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#00F3FF] shadow-[0_0_8px_#00F3FF]" />
              )}
              <div className="relative">
                <span className="material-symbols-outlined text-xl leading-none">{icon}</span>
                {locked && (
                  <span className="absolute -top-0.5 -right-1.5 material-symbols-outlined text-[9px] text-[#b9cacb]/40 leading-none">
                    lock
                  </span>
                )}
              </div>
              <span className="text-[9px] font-mono tracking-widest uppercase leading-none">
                {label}
              </span>
            </Link>
          );
        })}

        {/* System menu trigger */}
        <button
          onClick={onOpenSystemMenu}
          className="flex-1 flex flex-col items-center justify-center gap-1 text-[#b9cacb]/40 hover:text-[#FE00FE] active:text-[#FE00FE] transition-all duration-150"
          aria-label="Open system menu"
        >
          <span className="material-symbols-outlined text-xl leading-none">power_settings_new</span>
          <span className="text-[9px] font-mono tracking-widest uppercase leading-none">System</span>
        </button>
      </div>
    </nav>
  );
}
