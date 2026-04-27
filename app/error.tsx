'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-24 h-24 bg-red-50 dark:bg-red-950 rounded-3xl flex items-center justify-center mb-6">
        <AlertTriangle className="w-12 h-12 text-red-400" />
      </div>
      <h2
        className="text-2xl font-bold mb-3 text-stone-800 dark:text-stone-200"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Something went wrong
      </h2>
      <p className="text-stone-500 mb-8 max-w-sm">
        An unexpected error occurred. Please try again or return to the home page.
      </p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="btn-primary flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
        <Link href="/" className="btn-secondary">Go Home</Link>
      </div>
    </div>
  );
}
