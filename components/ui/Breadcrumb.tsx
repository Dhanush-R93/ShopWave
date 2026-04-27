import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
  href?: string;
  label: string;
}

export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="flex items-center gap-1 text-sm text-stone-500 dark:text-stone-400 mb-6">
      <Link href="/" className="hover:text-orange-500 transition-colors">
        <Home className="w-4 h-4" />
      </Link>
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight className="w-4 h-4 text-stone-300 dark:text-stone-600" />
          {crumb.href ? (
            <Link href={crumb.href} className="hover:text-orange-500 transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-stone-800 dark:text-stone-200 font-medium">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
