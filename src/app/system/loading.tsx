export default function SystemLoading() {
  return (
    <div className="p-6 md:p-8 flex flex-col h-full gap-6 animate-pulse">
      {/* Header */}
      <div className="flex justify-between items-end shrink-0">
        <div className="space-y-2">
          <div className="skeleton h-3 w-24 rounded-none" />
          <div className="skeleton h-10 w-40 rounded-none" />
          <div className="skeleton h-2.5 w-56 rounded-none" />
        </div>
        <div className="hidden md:flex gap-4">
          <div className="skeleton h-3 w-28 rounded-none" />
          <div className="skeleton h-3 w-32 rounded-none" />
        </div>
      </div>

      {/* Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        {[0, 1].map((i) => (
          <div
            key={i}
            className={`bg-[#0a0a0b] border flex flex-col min-h-[400px] ${
              i === 0 ? "border-[#00F3FF]/15" : "border-[#FE00FE]/15"
            }`}
          >
            <div className="bg-[#1b1b1d] px-4 py-2 border-b border-[#3a494b]/20">
              <div className="skeleton h-2.5 w-48 rounded-none" />
            </div>
            <div className="flex-1 p-4 space-y-2">
              {Array.from({ length: 14 }).map((_, j) => (
                <div key={j} className="skeleton h-3.5 rounded-none" style={{ width: `${50 + Math.random() * 50}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
