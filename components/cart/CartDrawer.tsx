'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, getTotalItems, getTotalPrice, getShipping } = useCartStore();
  const totalItems = getTotalItems();
  const total = getTotalPrice();
  const shipping = getShipping();

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Prevent scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-stone-950 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100 dark:border-stone-800">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-orange-500" />
                <h2 className="font-bold text-stone-900 dark:text-stone-100">
                  Cart
                  {totalItems > 0 && (
                    <span className="ml-2 text-sm text-stone-400 font-normal">({totalItems} items)</span>
                  )}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <ShoppingBag className="w-16 h-16 text-stone-200 dark:text-stone-700 mb-4" />
                  <p className="font-semibold text-stone-600 dark:text-stone-400 mb-2">Your cart is empty</p>
                  <p className="text-sm text-stone-400 mb-6">Add some items to get started</p>
                  <button
                    onClick={onClose}
                    className="btn-primary text-sm px-5 py-2.5"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map(item => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      className="flex gap-3 p-3 rounded-2xl bg-stone-50 dark:bg-stone-900"
                    >
                      {/* Image */}
                      <Link href={`/products/${item.product.id}`} onClick={onClose} className="flex-shrink-0">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      </Link>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.product.id}`} onClick={onClose}>
                          <p className="text-xs font-semibold text-stone-800 dark:text-stone-200 line-clamp-2 hover:text-orange-500 transition-colors leading-snug">
                            {item.product.name}
                          </p>
                        </Link>
                        <p className="text-xs text-orange-500 font-medium mt-0.5">{formatPrice(item.product.price)}</p>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1.5 bg-white dark:bg-stone-800 rounded-lg p-0.5 border border-stone-200 dark:border-stone-700">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              disabled={item.quantity >= item.product.stock}
                              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors disabled:opacity-40"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-stone-700 dark:text-stone-300">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => {
                                removeItem(item.product.id);
                                toast.success('Removed', { icon: '🗑️' });
                              }}
                              className="p-1 rounded-lg text-stone-300 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-stone-100 dark:border-stone-800 px-5 py-4 space-y-3">
                {shipping === 0 ? (
                  <div className="text-xs text-center text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-950 py-2 rounded-xl">
                    🎉 You qualify for FREE shipping!
                  </div>
                ) : (
                  <div className="text-xs text-center text-stone-500 bg-stone-50 dark:bg-stone-900 py-2 rounded-xl">
                    Add {formatPrice(999 - useCartStore.getState().getSubtotal())} more for free shipping
                  </div>
                )}

                <div className="flex justify-between items-center py-1">
                  <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Total</span>
                  <span className="text-lg font-bold text-orange-500">{formatPrice(total)}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/cart"
                    onClick={onClose}
                    className="btn-secondary text-sm text-center py-3"
                  >
                    View Cart
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={onClose}
                    className="btn-primary text-sm text-center py-3"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
