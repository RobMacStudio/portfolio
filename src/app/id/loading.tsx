export default function IdentityLoading() {
  return (
    <div className="p-8 pb-4 animate-pulse">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="skeleton h-3 w-28 rounded-none" />
        <div className="skeleton h-10 w-44 rounded-none" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left panel */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Avatar + bio */}
          <div className="bg-[#201f21] border border-[#3a494b]/20 p-5 space-y-4">
            <div className="skeleton w-24 h-24 rounded-none mx-auto" />
            <div className="space-y-2 text-center">
              <div className="skeleton h-4 w-32 rounded-none mx-auto" />
              <div className="skeleton h-2.5 w-24 rounded-none mx-auto" />
            </div>
            {/* Skill bars */}
            <div className="space-y-3 pt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between">
                    <div className="skeleton h-2 w-20 rounded-none" />
                    <div className="skeleton h-2 w-8 rounded-none" />
                  </div>
                  <div className="skeleton h-1.5 w-full rounded-none" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Career log */}
          <div className="bg-[#0e0e10] border border-[#3a494b]/20 flex-1">
            <div className="bg-[#1b1b1d] px-4 py-2 border-b border-[#3a494b]/20">
              <div className="skeleton h-2.5 w-32 rounded-none" />
            </div>
            <div className="p-4 space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex gap-4">
                  <div className="skeleton w-16 h-2 rounded-none mt-1 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="skeleton h-2.5 w-40 rounded-none" />
                    <div className="skeleton h-2 w-full rounded-none" />
                    <div className="skeleton h-2 w-4/5 rounded-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech grid */}
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton h-16 rounded-none" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
