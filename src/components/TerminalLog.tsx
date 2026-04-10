interface LogEntry {
  timestamp: string;
  message: string;
  variant?: "default" | "critical";
}

interface TerminalLogProps {
  entries: LogEntry[];
}

export function TerminalLog({ entries }: TerminalLogProps) {
  return (
    <div className="p-6 font-mono text-xs space-y-4 h-full">
      {entries.map((entry, i) =>
        entry.variant === "critical" ? (
          <div
            key={i}
            className="p-2 bg-[#FE00FE]/10 border-l-2 border-[#FE00FE]"
          >
            <p className="text-[#FE00FE] font-bold">[{entry.timestamp}]</p>
            <p className="text-[#e5e1e4] italic mt-1">{entry.message}</p>
          </div>
        ) : (
          <div
            key={i}
            className="group cursor-pointer hover:bg-[#00F3FF]/5 p-2 border-l-2 border-transparent hover:border-[#00F3FF] transition-all duration-150"
          >
            <p className="text-[#00F3FF]/60">[{entry.timestamp}]</p>
            <p className="text-[#e5e1e4] leading-relaxed mt-1">{entry.message}</p>
          </div>
        )
      )}
    </div>
  );
}

export type { LogEntry };
