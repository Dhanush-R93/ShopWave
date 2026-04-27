export default function ProductsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex gap-8">
        <div className="hidden md:block w-64 flex-shrink-0">
          <div className="card p-5 space-y-4">
            <div className="shimmer h-5 w-20 rounded" />
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="shimmer h-4 rounded w-full" />
            ))}
          </div>
        </div>
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="shimmer h-52 w-full" />
              <div className="p-4 space-y-3">
                <div className="shimmer h-3 rounded w-1/3" />
                <div className="shimmer h-4 rounded w-4/5" />
                <div className="shimmer h-3 rounded w-1/2" />
                <div className="flex justify-between mt-2">
                  <div className="shimmer h-5 rounded w-1/3" />
                  <div className="shimmer h-8 w-8 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
