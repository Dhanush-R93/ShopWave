'use client';

import { useState, use } from 'react'; // Added 'use'
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { getProductById, getRelatedProducts } from '@/lib/products';
import { useCartStore, useWishlistStore } from '@/store';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { StarRating } from '@/components/ui/StarRating';
import { ProductGrid } from '@/components/product/ProductGrid';

// Removed 'async' from the function
export default function ProductDetailPage({ params }: { 
  params: Promise<{ id: string }> 
}) {
  // Use the 'use' hook to unwrap params in a Client Component
  const { id } = use(params);
  
  const product = getProductById(id);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  
  // Hooks now work correctly because the function is not async
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const addItem = useCartStore(s => s.addItem);
  const { isWishlisted, toggleWishlist } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0;

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    toast.success(`Added ${quantity} item${quantity > 1 ? 's' : ''} to cart!`, { icon: '🛒' });
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    toast.success(added ? 'Added to wishlist!' : 'Removed from wishlist', {
      icon: added ? '❤️' : '💔',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb
        crumbs={[
          { href: '/products', label: 'Products' },
          { href: `/products?category=${product.category}`, label: product.category },
          { label: product.name.split(' ').slice(0, 3).join(' ') },
        ]}
      />

      <div className="grid md:grid-cols-2 gap-10 mb-16">
        {/* Images */}
        <div className="space-y-3">
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0.7, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative h-80 md:h-[480px] rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800"
          >
            <Image
              src={product.images[selectedImage] || product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {product.badge && (
              <div className="absolute top-4 left-4 badge bg-orange-500 text-white text-sm">
                {product.badge}
              </div>
            )}
            {discount > 0 && (
              <div className="absolute top-4 right-4 badge bg-red-500 text-white text-sm">
                -{discount}%
              </div>
            )}
          </motion.div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i ? 'border-orange-500' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-5">
          <div>
            <p className="text-sm font-semibold text-orange-500 uppercase tracking-wide mb-2">
              {product.category}
            </p>
            <h1
              className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-stone-100 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {product.name}
            </h1>
          </div>

          <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />

          {/* Price */}
          <div className="flex items-end gap-3">
            <span className="text-3xl font-bold text-orange-500">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-stone-400 line-through">{formatPrice(product.originalPrice)}</span>
                <span className="badge bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-sm">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
            {product.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map(tag => (
              <span key={tag} className="text-xs px-3 py-1 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500'}`} />
            <span className="text-sm font-medium">
              {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left!` : 'Out of Stock'}
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-stone-600 dark:text-stone-400">Quantity:</span>
            <div className="flex items-center gap-3 bg-stone-100 dark:bg-stone-800 rounded-xl p-1">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-stone-700 transition-colors font-bold"
              >
                −
              </button>
              <span className="text-sm font-bold w-6 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-stone-700 transition-colors font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-base transition-all ${
                addedToCart
                  ? 'bg-green-500 text-white'
                  : 'btn-primary'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={addedToCart ? 'added' : 'add'}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex items-center gap-2"
                >
                  {addedToCart ? (
                    <><CheckCircle className="w-5 h-5" /> Added to Cart!</>
                  ) : (
                    <><ShoppingCart className="w-5 h-5" /> Add to Cart</>
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              onClick={handleWishlist}
              className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                wishlisted
                  ? 'border-red-500 bg-red-50 dark:bg-red-950 text-red-500'
                  : 'border-stone-200 dark:border-stone-700 hover:border-red-300 text-stone-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-red-500' : ''}`} />
            </button>

            <button className="w-12 h-12 rounded-xl border-2 border-stone-200 dark:border-stone-700 flex items-center justify-center text-stone-500 hover:border-stone-300 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Assurances */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: Truck, label: 'Free Delivery', sub: 'Above ₹999' },
              { icon: Shield, label: 'Secure Pay', sub: '100% safe' },
              { icon: RotateCcw, label: 'Easy Return', sub: '30 days' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center gap-1 p-3 bg-stone-50 dark:bg-stone-900 rounded-xl text-center">
                <Icon className="w-5 h-5 text-orange-500" />
                <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">{label}</p>
                <p className="text-[10px] text-stone-400">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      {product.reviews.length > 0 && (
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Customer Reviews
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {product.reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card p-5"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Image
                      src={review.avatar}
                      alt={review.author}
                      width={36}
                      height={36}
                      className="rounded-full"
                    />
                    <div>
                      <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                        {review.author}
                      </p>
                      <p className="text-xs text-stone-400">{review.date}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <span className="text-[11px] text-green-600 dark:text-green-400 font-medium flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <StarRating rating={review.rating} />
                <p className="mt-2 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {review.comment}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            You May Also Like
          </h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}