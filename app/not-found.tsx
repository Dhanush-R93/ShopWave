import Link from 'next/link';
import { PackageSearch, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-28 h-28 bg-orange-50 dark:bg-orange-950 rounded-3xl flex items-center justify-center mb-6">
        <PackageSearch className="w-14 h-14 text-orange-400" />
      </div>

      <h1
        className="text-6xl font-bold text-stone-200 dark:text-stone-800 mb-2"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        404
      </h1>
      <h2
        className="text-2xl font-bold text-stone-800 dark:text-stone-200 mb-3"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Page Not Found
      </h2>
      <p className="text-stone-500 dark:text-stone-400 max-w-sm mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/" className="btn-primary flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <Link href="/products" className="btn-secondary flex items-center justify-center gap-2">
          Browse Products
        </Link>
      </div>
    </div>
  );
}
