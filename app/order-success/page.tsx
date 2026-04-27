'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle, Package, MapPin, CreditCard, ArrowRight, ShoppingBag } from 'lucide-react';
import { Order } from '@/types';
import { formatPrice } from '@/lib/utils';

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('lastOrder');
    if (stored) {
      setOrder(JSON.parse(stored));
    }
  }, []);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold mb-4">No recent order found</h2>
        <Link href="/products" className="btn-primary inline-flex">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      {/* Success Header */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="flex flex-col items-center text-center mb-10"
      >
        <div className="w-20 h-20 bg-green-100 dark:bg-green-950 rounded-full flex items-center justify-center mb-4">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold mb-2"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Order Placed! 🎉
        </motion.h1>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-stone-500"
        >
          Thank you for your purchase. We&apos;ll send you a confirmation email shortly.
        </motion.p>
      </motion.div>

      {/* Order ID Banner */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6"
      >
        <div>
          <p className="text-xs text-orange-600 dark:text-orange-400 font-semibold uppercase tracking-wide">Order ID</p>
          <p className="text-lg font-bold text-orange-700 dark:text-orange-300">#{order.id}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400">
          <Package className="w-4 h-4" />
          <span>Estimated delivery: <strong>{order.estimatedDelivery}</strong></span>
        </div>
      </motion.div>

      {/* Order Items */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="card p-5 mb-4"
      >
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-orange-500" />
          Order Items ({order.items.length})
        </h3>
        <div className="space-y-3">
          {order.items.map(item => (
            <div key={item.product.id} className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800 flex-shrink-0">
                <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="56px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-stone-800 dark:text-stone-200 line-clamp-1">{item.product.name}</p>
                <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-bold text-stone-800 dark:text-stone-200 flex-shrink-0">
                {formatPrice(item.product.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-100 dark:border-stone-800 mt-4 pt-4 space-y-2">
          <div className="flex justify-between text-sm text-stone-600 dark:text-stone-400">
            <span>Subtotal</span><span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-stone-600 dark:text-stone-400">
            <span>Shipping</span>
            <span className={order.shipping === 0 ? 'text-green-500 font-medium' : ''}>
              {order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}
            </span>
          </div>
          <div className="flex justify-between text-sm text-stone-600 dark:text-stone-400">
            <span>GST</span><span>{formatPrice(order.tax)}</span>
          </div>
          <div className="flex justify-between font-bold text-base pt-2 border-t border-stone-100 dark:border-stone-800">
            <span>Total Paid</span>
            <span className="text-orange-500">{formatPrice(order.total)}</span>
          </div>
        </div>
      </motion.div>

      {/* Delivery & Payment */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="grid sm:grid-cols-2 gap-4 mb-8"
      >
        <div className="card p-5">
          <h4 className="font-bold mb-3 flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-orange-500" /> Shipping To
          </h4>
          <div className="text-sm text-stone-600 dark:text-stone-400 space-y-1">
            <p className="font-semibold text-stone-800 dark:text-stone-200">
              {order.address.firstName} {order.address.lastName}
            </p>
            <p>{order.address.address}</p>
            <p>{order.address.city}, {order.address.state} {order.address.zip}</p>
            <p>{order.address.country}</p>
          </div>
        </div>
        <div className="card p-5">
          <h4 className="font-bold mb-3 flex items-center gap-2 text-sm">
            <CreditCard className="w-4 h-4 text-orange-500" /> Payment
          </h4>
          <div className="text-sm text-stone-600 dark:text-stone-400 space-y-1">
            <p className="font-semibold text-stone-800 dark:text-stone-200 capitalize">
              {order.payment.method === 'card' ? '💳 Credit/Debit Card' :
               order.payment.method === 'upi' ? '📱 UPI' : '💵 Cash on Delivery'}
            </p>
            {order.payment.cardLast4 && (
              <p>Ending in •••• {order.payment.cardLast4}</p>
            )}
            <p className="text-green-500 font-medium">✓ Payment Confirmed</p>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <Link href="/products" className="btn-primary flex-1 text-center flex items-center justify-center gap-2">
          Continue Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
        <button className="btn-secondary flex-1 text-center">
          Track Order
        </button>
      </motion.div>
    </div>
  );
}
