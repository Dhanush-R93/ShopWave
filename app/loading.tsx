export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2 mb-8">
        <div className="shimmer h-4 w-10 rounded" />
        <div className="shimmer h-4 w-4 rounded" />
        <div className="shimmer h-4 w-24 rounded" />
      </div>

      {/* Hero skeleton */}
      <div className="shimmer h-64 md:h-80 rounded-3xl mb-10" />

      {/* Cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card overflow-hidden">
            <div className="shimmer h-52 w-full" />
            <div className="p-4 space-y-3">
              <div className="shimmer h-3 rounded w-1/3" />
              <div className="shimmer h-4 rounded w-4/5" />
              <div className="shimmer h-3 rounded w-1/2" />
              <div className="flex justify-between items-center mt-2">
                <div className="shimmer h-5 rounded w-1/3" />
                <div className="shimmer h-8 w-8 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
