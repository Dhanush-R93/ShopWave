export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="shimmer h-56 w-full" />
      <div className="p-4 space-y-3">
        <div className="shimmer h-4 rounded w-3/4" />
        <div className="shimmer h-3 rounded w-1/2" />
        <div className="flex justify-between items-center mt-2">
          <div className="shimmer h-5 rounded w-1/3" />
          <div className="shimmer h-8 w-8 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div className="shimmer h-96 rounded-2xl" />
      <div className="space-y-4">
        <div className="shimmer h-8 rounded w-4/5" />
        <div className="shimmer h-4 rounded w-1/3" />
        <div className="shimmer h-6 rounded w-1/4" />
        <div className="shimmer h-20 rounded w-full" />
        <div className="shimmer h-12 rounded-xl w-full" />
      </div>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex gap-2">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
