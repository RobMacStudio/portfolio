export default function DashboardLoading() {
  return (
    <div className="p-8 pb-4 animate-pulse">
      {/* Header */}
      <div className="mb-8 flex justify-between items-end">
        <div className="space-y-2">
          <div className="skeleton h-3 w-32 rounded-none" />
          <div className="skeleton h-10 w-56 rounded-none" />
          <div className="skeleton h-2 w-48 rounded-none" />
        </div>
        <div className="skeleton h-8 w-28 rounded-none" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left col */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* System status panel */}
          <div className="bg-[#2a2a2c] border border-[#3a494b]/30">
            <div className="bg-[#1b1b1d] px-4 py-2 border-b border-[#3a494b]/20">
              <div className="skeleton h-2.5 w-24 rounded-none" />
            </div>
            <div className="p-4 space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between px-2 py-1">
                  <div className="skeleton h-2 w-28 rounded-none" />
                  <div className="skeleton h-2 w-14 rounded-none" />
                </div>
              ))}
            </div>
          </div>

          {/* Quick nav panel */}
          <div className="bg-[#201f21] border border-[#3a494b]/20">
            <div className="bg-[#1b1b1d] px-4 py-2 border-b border-[#3a494b]/20">
              <div className="skeleton h-2.5 w-20 rounded-none" />
            </div>
            <div className="p-3 space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3 border border-[#3a494b]/10">
                  <div className="skeleton w-6 h-6 rounded-none shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <div className="skeleton h-2.5 w-20 rounded-none" />
                    <div className="skeleton h-2 w-32 rounded-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right col */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-[#2a2a2c] border border-[#3a494b]/20 p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="skeleton w-5 h-5 rounded-none" />
                  <div className="skeleton h-2 w-20 rounded-none" />
                </div>
                <div className="skeleton h-9 w-12 rounded-none mb-2" />
                <div className="skeleton h-px w-full rounded-none" />
              </div>
            ))}
          </div>

          {/* Recent projects panel */}
          <div className="bg-[#0e0e10] border border-[#3a494b]/20 flex-1">
            <div className="bg-[#2a2a2c] px-4 py-2 flex items-center justify-between border-b border-[#3a494b]/20">
              <div className="skeleton h-2.5 w-40 rounded-none" />
              <div className="skeleton h-2.5 w-16 rounded-none" />
            </div>
            <div className="divide-y divide-[#3a494b]/10">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="px-4 py-3 flex items-start gap-4">
                  <div className="skeleton w-1.5 h-1.5 rounded-full mt-1 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="skeleton h-2.5 w-36 rounded-none" />
                    <div className="skeleton h-2 w-full rounded-none" />
                    <div className="flex gap-1">
                      {Array.from({ length: 3 }).map((_, j) => (
                        <div key={j} className="skeleton h-3.5 w-12 rounded-none" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
