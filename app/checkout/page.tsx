'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ShippingAddress, PaymentInfo } from '@/types';
import { generateOrderId, getEstimatedDelivery } from '@/lib/utils';

export default function CheckoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { items, clearCart, getSubtotal, getShipping, getTax, getTotalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-xl font-bold mb-4">Nothing to checkout</h2>
        <Link href="/products" className="btn-primary inline-flex">Browse Products</Link>
      </div>
    );
  }

  const handleSubmit = async (data: { address: ShippingAddress; payment: PaymentInfo }) => {
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const order = {
      id: generateOrderId(),
      items,
      subtotal: getSubtotal(),
      shipping: getShipping(),
      tax: getTax(),
      total: getTotalPrice(),
      address: data.address,
      payment: data.payment,
      createdAt: new Date().toISOString(),
      estimatedDelivery: getEstimatedDelivery(),
    };

    sessionStorage.setItem('lastOrder', JSON.stringify(order));
    clearCart();
    router.push('/order-success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb
        crumbs={[
          { href: '/cart', label: 'Cart' },
          { label: 'Checkout' },
        ]}
      />

      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold mb-8"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Checkout
      </motion.h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CheckoutForm onSubmit={handleSubmit} loading={loading} />
        </div>

        <div>
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
