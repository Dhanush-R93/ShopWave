export default function ProductDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-2 mb-8">
        {[1,2,3].map(i => <div key={i} className="shimmer h-4 w-16 rounded" />)}
      </div>
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <div className="space-y-3">
          <div className="shimmer h-96 rounded-2xl" />
          <div className="flex gap-3">
            {[1,2,3].map(i => <div key={i} className="shimmer w-20 h-20 rounded-xl" />)}
          </div>
        </div>
        <div className="space-y-5">
          <div className="shimmer h-3 w-24 rounded" />
          <div className="shimmer h-8 w-4/5 rounded" />
          <div className="shimmer h-4 w-40 rounded" />
          <div className="shimmer h-8 w-36 rounded" />
          <div className="shimmer h-20 w-full rounded" />
          <div className="shimmer h-14 w-full rounded-xl" />
          <div className="grid grid-cols-3 gap-3">
            {[1,2,3].map(i => <div key={i} className="shimmer h-20 rounded-xl" />)}
          </div>
        </div>
      </div>
    </div>
  );
}
