'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingCart, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store';
import { CartItem } from '@/components/cart/CartItem';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const items = useCartStore(s => s.items);
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <Breadcrumb crumbs={[{ label: 'Cart' }]} />
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-orange-50 dark:bg-orange-950 rounded-3xl flex items-center justify-center mb-6">
            <ShoppingCart className="w-12 h-12 text-orange-400" />
          </div>
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your cart is empty
          </h2>
          <p className="text-stone-500 mb-8">
            Looks like you haven&apos;t added anything yet. Start shopping!
          </p>
          <Link href="/products" className="btn-primary flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb crumbs={[{ label: 'Cart' }]} />

      <div className="flex items-center gap-3 mb-8">
        <ShoppingCart className="w-6 h-6 text-orange-500" />
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
          Shopping Cart
        </h1>
        <span className="badge bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {items.map(item => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </AnimatePresence>

          <div className="pt-4">
            <Link
              href="/products"
              className="text-sm text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1 group"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        <div>
          <OrderSummary
            showCheckoutButton
            onCheckout={() => router.push('/checkout')}
          />
        </div>
      </div>
    </div>
  );
}
