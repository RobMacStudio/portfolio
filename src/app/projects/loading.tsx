export default function ProjectsLoading() {
  return (
    <div className="p-8 pb-4 animate-pulse">
      {/* Header */}
      <div className="mb-8 flex justify-between items-end">
        <div className="space-y-2">
          <div className="skeleton h-3 w-28 rounded-none" />
          <div className="skeleton h-10 w-48 rounded-none" />
        </div>
        {/* Filter chips */}
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-7 w-16 rounded-none" />
          ))}
        </div>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-[#2a2a2c] border border-[#3a494b]/20 p-5 space-y-3">
            {/* Card header */}
            <div className="flex items-start justify-between">
              <div className="space-y-1.5">
                <div className="skeleton h-3 w-36 rounded-none" />
                <div className="skeleton h-2 w-12 rounded-none" />
              </div>
              <div className="skeleton w-5 h-5 rounded-full" />
            </div>
            {/* Description lines */}
            <div className="space-y-1.5">
              <div className="skeleton h-2 w-full rounded-none" />
              <div className="skeleton h-2 w-5/6 rounded-none" />
              <div className="skeleton h-2 w-3/4 rounded-none" />
            </div>
            {/* Tech tags */}
            <div className="flex gap-1 flex-wrap pt-1">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="skeleton h-4 w-14 rounded-none" />
              ))}
            </div>
            {/* Footer */}
            <div className="flex justify-between items-center pt-2 border-t border-[#3a494b]/10">
              <div className="skeleton h-2 w-16 rounded-none" />
              <div className="flex gap-2">
                <div className="skeleton w-5 h-5 rounded-none" />
                <div className="skeleton w-5 h-5 rounded-none" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
