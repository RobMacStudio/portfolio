interface SkillBarProps {
  label: string;
  value: number; // 0–100
}

export function SkillBar({ label, value }: SkillBarProps) {
  return (
    <div className="group/skill">
      <div className="flex justify-between text-[10px] font-mono tracking-widest mb-1 uppercase group-hover/skill:text-[#00F3FF] text-[#b9cacb] transition-colors">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 bg-[#0e0e10] overflow-hidden border border-[#3a494b]/10">
        <div
          className="h-full bg-[#00F3FF] group-hover/skill:bg-[#FE00FE] transition-all duration-500 relative shadow-[0_0_10px_rgba(0,243,255,0.3)] overflow-hidden"
          style={{ width: `${value}%` }}
        >
          {/* Shimmer sweep on hover */}
          <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover/skill:translate-x-full transition-transform duration-1000" />
        </div>
      </div>
    </div>
  );
}
