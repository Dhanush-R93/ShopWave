'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Product } from '@/types';
import { useCartStore, useWishlistStore } from '@/store';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { StarRating } from '@/components/ui/StarRating';

const BADGE_COLORS: Record<string, string> = {
  'Best Seller': 'bg-amber-500 text-white',
  'New': 'bg-blue-500 text-white',
  'Sale': 'bg-red-500 text-white',
  'Hot Deal': 'bg-rose-600 text-white',
  'Top Rated': 'bg-emerald-600 text-white',
  'Bestseller': 'bg-amber-600 text-white',
  'Premium': 'bg-violet-600 text-white',
};

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore(s => s.addItem);
  const { isWishlisted, toggleWishlist } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name.split(' ').slice(0, 3).join(' ')} added to cart!`, {
      icon: '🛒',
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    const added = toggleWishlist(product);
    toast.success(added ? 'Added to wishlist!' : 'Removed from wishlist', {
      icon: added ? '❤️' : '💔',
    });
  };

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link href={`/products/${product.id}`} className="block group">
        <div className="card overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          {/* Image */}
          <div className="relative overflow-hidden bg-stone-50 dark:bg-stone-800 h-52">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {/* Badge */}
            {product.badge && (
              <div className={`absolute top-3 left-3 badge ${BADGE_COLORS[product.badge] || 'bg-stone-700 text-white'}`}>
                {product.badge}
              </div>
            )}
            {/* Discount */}
            {discount > 0 && (
              <div className="absolute top-3 right-3 badge bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300">
                -{discount}%
              </div>
            )}
            {/* Wishlist */}
            <button
              onClick={handleWishlist}
              className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
                wishlisted
                  ? 'bg-red-500 text-white scale-110'
                  : 'bg-white/90 text-stone-600 hover:bg-red-50 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Content */}
          <div className="p-4">
            <p className="text-xs text-orange-500 font-semibold uppercase tracking-wide mb-1">
              {product.category}
            </p>
            <h3 className="text-sm font-semibold text-stone-800 dark:text-stone-200 line-clamp-2 mb-2 group-hover:text-orange-500 transition-colors">
              {product.name}
            </h3>
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />

            <div className="flex items-center justify-between mt-3">
              <div>
                <span className="text-base font-bold text-stone-900 dark:text-stone-100">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="ml-2 text-xs text-stone-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <button
                onClick={handleAddToCart}
                className="w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-lg flex items-center justify-center transition-all active:scale-90"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>

            {product.stock <= 5 && (
              <p className="text-[11px] text-red-500 mt-2 font-medium">
                Only {product.stock} left!
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
