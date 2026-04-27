'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useWishlistStore, useCartStore } from '@/store';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { StarRating } from '@/components/ui/StarRating';
import { formatPrice } from '@/lib/utils';

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore(s => s.addItem);

  const handleAddToCart = (product: typeof items[0]['product']) => {
    addToCart(product);
    removeItem(product.id);
    toast.success('Moved to cart!', { icon: '🛒' });
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <Breadcrumb crumbs={[{ label: 'Wishlist' }]} />
        <div className="flex flex-col items-center py-20">
          <div className="w-24 h-24 bg-red-50 dark:bg-red-950 rounded-3xl flex items-center justify-center mb-6">
            <Heart className="w-12 h-12 text-red-300" />
          </div>
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your wishlist is empty
          </h2>
          <p className="text-stone-500 mb-8">Save items you love for later.</p>
          <Link href="/products" className="btn-primary">Explore Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb crumbs={[{ label: 'Wishlist' }]} />

      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-6 h-6 text-red-500 fill-red-500" />
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
          My Wishlist
        </h1>
        <span className="badge bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <AnimatePresence>
          {items.map((item, i) => (
            <motion.div
              key={item.product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="card overflow-hidden">
                <Link href={`/products/${item.product.id}`} className="block">
                  <div className="relative h-48 bg-stone-100 dark:bg-stone-800">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                </Link>

                <div className="p-4">
                  <p className="text-xs text-orange-500 font-semibold uppercase mb-1">{item.product.category}</p>
                  <Link href={`/products/${item.product.id}`}>
                    <h3 className="text-sm font-semibold text-stone-800 dark:text-stone-200 line-clamp-2 mb-2 hover:text-orange-500 transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>
                  <StarRating rating={item.product.rating} />
                  <p className="text-base font-bold text-stone-900 dark:text-stone-100 mt-2">
                    {formatPrice(item.product.price)}
                  </p>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleAddToCart(item.product)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => {
                        removeItem(item.product.id);
                        toast.success('Removed from wishlist', { icon: '💔' });
                      }}
                      className="p-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-stone-400 hover:text-red-500 hover:border-red-300 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
