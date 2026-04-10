import { CliTerminal } from "@/components/CliTerminal";
import { LogStream } from "@/components/LogStream";

export default function SystemPage() {
  return (
    <div className="p-6 md:p-8 flex flex-col h-full gap-6">
      {/* Header */}
      <header className="flex justify-between items-end shrink-0">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <span className="text-xs font-mono text-[#00F3FF]/50">SYSTEM_ROOT //</span>
            <h1 className="text-4xl font-black font-headline text-[#e3fdff] tracking-tighter uppercase">
              System
            </h1>
          </div>
          <p className="text-[#b9cacb] font-label text-xs tracking-widest opacity-70">
            OPERATOR_CONSOLE // SECURE_CHANNEL_ACTIVE
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4 text-right">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F3FF] animate-pulse" />
            <span className="text-[10px] font-mono text-[#00F3FF]/50">SESSION_ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FE00FE]" />
            <span className="text-[10px] font-mono text-[#FE00FE]/50">LOG_PIPELINE_ONLINE</span>
          </div>
        </div>
      </header>

      {/* Two-column panel area — fills remaining height */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        <CliTerminal />
        <LogStream />
      </div>
    </div>
  );
}
