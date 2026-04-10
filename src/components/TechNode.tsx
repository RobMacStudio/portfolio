interface TechNodeProps {
  label: string;
  icon: string; // Material Symbol name
  proficiency?: number; // 0–100
}

export function TechNode({ label, icon, proficiency = 80 }: TechNodeProps) {
  return (
    <div className="bg-[#201f21] p-3 border border-[#3a494b]/10 hover:border-[#00f3ff]/40 transition-all group relative overflow-hidden cursor-crosshair">
      {/* Hover fill */}
      <div className="absolute inset-0 bg-[#00F3FF]/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

      <span className="material-symbols-outlined text-xl text-[#00F3FF] mb-2 block group-hover:scale-110 transition-transform relative z-10">
        {icon}
      </span>
      <p className="text-[9px] font-mono font-bold text-[#b9cacb] group-hover:text-[#00F3FF] transition-colors relative z-10 uppercase">
        {label}
      </p>

      {/* Proficiency micro-bar */}
      <div className="mt-2 h-px w-full bg-[#3a494b]/30 relative z-10">
        <div
          className="h-full bg-[#00F3FF] group-hover:w-full transition-all duration-700"
          style={{ width: `${proficiency}%` }}
        />
      </div>
    </div>
  );
}
