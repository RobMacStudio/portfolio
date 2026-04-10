export default function ProjectDetailLoading() {
  return (
    <div className="p-6 md:p-8 max-w-4xl animate-pulse">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <div className="skeleton h-2.5 w-16 rounded-none" />
        <div className="skeleton h-2.5 w-2 rounded-none" />
        <div className="skeleton h-2.5 w-32 rounded-none" />
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="skeleton h-12 w-72 rounded-none mb-3" />
        <div className="flex gap-2">
          <div className="skeleton h-6 w-20 rounded-none" />
          <div className="skeleton h-6 w-14 rounded-none" />
        </div>
      </div>

      {/* Image placeholder */}
      <div className="skeleton w-full aspect-video rounded-none mb-8" />

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#1b1b1d] border border-[#3a494b]/20">
          <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20">
            <div className="skeleton h-2.5 w-28 rounded-none" />
          </div>
          <div className="p-5 space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton h-2.5 rounded-none" style={{ width: `${60 + Math.random() * 40}%` }} />
            ))}
          </div>
        </div>
        <div className="bg-[#1b1b1d] border border-[#3a494b]/20">
          <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20">
            <div className="skeleton h-2.5 w-20 rounded-none" />
          </div>
          <div className="p-4 flex flex-wrap gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton h-6 w-14 rounded-none" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-3 bg-[#1b1b1d] border border-[#3a494b]/20">
          <div className="bg-[#131315] px-4 py-2 border-b border-[#3a494b]/20">
            <div className="skeleton h-2.5 w-32 rounded-none" />
          </div>
          <div className="grid grid-cols-4 divide-x divide-[#3a494b]/10">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="px-4 py-3 space-y-1.5">
                <div className="skeleton h-2 w-8 rounded-none" />
                <div className="skeleton h-3 w-16 rounded-none" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Back */}
      <div className="mt-8">
        <div className="skeleton h-2.5 w-32 rounded-none" />
      </div>
    </div>
  );
}
