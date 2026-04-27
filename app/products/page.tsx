'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, X, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { products } from '@/lib/products';
import { CATEGORIES, SortOption, FilterState } from '@/types';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState<FilterState>({
    category: searchParams.get('category') || 'All',
    priceRange: [0, 200000],
    rating: 0,
    search: searchParams.get('search') || '',
    sort: 'featured',
  });
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [filters]);

  useEffect(() => {
    const cat = searchParams.get('category') || 'All';
    const search = searchParams.get('search') || '';
    setFilters(prev => ({ ...prev, category: cat, search }));
  }, [searchParams]);

  const setFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
    if (filters.rating > 0) {
      result = result.filter(p => p.rating >= filters.rating);
    }

    switch (filters.sort) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      case 'newest': return result.sort((a, b) => parseInt(b.id) - parseInt(a.id));
      default: return result;
    }
  }, [filters]);

  const resetFilters = () => {
    setFilters({ category: 'All', priceRange: [0, 200000], rating: 0, search: '', sort: 'featured' });
    router.push('/products');
  };

  const hasActiveFilters = filters.category !== 'All' || filters.rating > 0 || filters.search !== '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb crumbs={[{ href: '/products', label: 'Products' }]} />

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="card p-5 sticky top-20 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-stone-800 dark:text-stone-200">Filters</h3>
              {hasActiveFilters && (
                <button onClick={resetFilters} className="text-xs text-orange-500 hover:text-orange-600 font-medium">
                  Clear all
                </button>
              )}
            </div>

            {/* Category */}
            <div>
              <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-3">Category</h4>
              <div className="space-y-1">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter('category', cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      filters.category === cat
                        ? 'bg-orange-50 dark:bg-orange-950 text-orange-600 font-semibold'
                        : 'text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-3">
                Max Price: ₹{filters.priceRange[1].toLocaleString()}
              </h4>
              <input
                type="range"
                min={0}
                max={200000}
                step={1000}
                value={filters.priceRange[1]}
                onChange={e => setFilter('priceRange', [0, parseInt(e.target.value)])}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-stone-400 mt-1">
                <span>₹0</span>
                <span>₹2,00,000</span>
              </div>
            </div>

            {/* Rating */}
            <div>
              <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-3">Min Rating</h4>
              <div className="flex gap-2">
                {[0, 3, 4, 4.5].map(r => (
                  <button
                    key={r}
                    onClick={() => setFilter('rating', r)}
                    className={`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors ${
                      filters.rating === r
                        ? 'bg-orange-500 text-white'
                        : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {r === 0 ? 'All' : `${r}★+`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Search + Sort + Filter Toggle */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={filters.search}
                onChange={e => setFilter('search', e.target.value)}
                placeholder="Search products..."
                className="input-field pl-10"
              />
              {filters.search && (
                <button onClick={() => setFilter('search', '')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-stone-400" />
                </button>
              )}
            </div>

            <div className="relative">
              <select
                value={filters.sort}
                onChange={e => setFilter('sort', e.target.value as SortOption)}
                className="input-field pr-8 appearance-none"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
            </div>

            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="md:hidden btn-secondary flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <span className="w-4 h-4 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center">
                  !
                </span>
              )}
            </button>
          </div>

          {/* Mobile Filters Drawer */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                className="md:hidden overflow-hidden mb-4"
              >
                <div className="card p-4 space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Category</h4>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map(cat => (
                        <button
                          key={cat}
                          onClick={() => setFilter('category', cat)}
                          className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                            filters.category === cat
                              ? 'bg-orange-500 text-white'
                              : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                      Max Price: ₹{filters.priceRange[1].toLocaleString()}
                    </h4>
                    <input
                      type="range"
                      min={0}
                      max={200000}
                      step={1000}
                      value={filters.priceRange[1]}
                      onChange={e => setFilter('priceRange', [0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-stone-500">
              {loading ? 'Loading...' : `${filtered.length} products found`}
              {filters.category !== 'All' && ` in ${filters.category}`}
            </p>
            {hasActiveFilters && (
              <button onClick={resetFilters} className="text-xs text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1">
                <X className="w-3 h-3" /> Clear filters
              </button>
            )}
          </div>

          <ProductGrid products={filtered} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
