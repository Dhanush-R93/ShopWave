'use client';

import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store';
import { Tag, Truck } from 'lucide-react';

interface OrderSummaryProps {
  showCheckoutButton?: boolean;
  onCheckout?: () => void;
}

export function OrderSummary({ showCheckoutButton = false, onCheckout }: OrderSummaryProps) {
  const subtotal = useCartStore(s => s.getSubtotal());
  const shipping = useCartStore(s => s.getShipping());
  const tax = useCartStore(s => s.getTax());
  const total = useCartStore(s => s.getTotalPrice());

  return (
    <div className="card p-5 space-y-4 sticky top-20">
      <h3 className="font-bold text-stone-900 dark:text-stone-100 text-lg">Order Summary</h3>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-stone-600 dark:text-stone-400">
          <span>Subtotal</span>
          <span className="font-medium text-stone-800 dark:text-stone-200">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between text-stone-600 dark:text-stone-400">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5" />
            <span>Shipping</span>
          </div>
          {shipping === 0 ? (
            <span className="text-emerald-600 font-semibold">FREE</span>
          ) : (
            <span className="font-medium text-stone-800 dark:text-stone-200">{formatPrice(shipping)}</span>
          )}
        </div>

        <div className="flex justify-between text-stone-600 dark:text-stone-400">
          <span>GST (18%)</span>
          <span className="font-medium text-stone-800 dark:text-stone-200">{formatPrice(tax)}</span>
        </div>

        {shipping > 0 && (
          <p className="text-xs text-orange-500 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            Add {formatPrice(999 - (subtotal < 999 ? subtotal : 0))} more for FREE shipping
          </p>
        )}
      </div>

      <div className="border-t border-stone-100 dark:border-stone-800 pt-4">
        <div className="flex justify-between font-bold text-base">
          <span>Total</span>
          <span className="text-orange-500">{formatPrice(total)}</span>
        </div>
      </div>

      {showCheckoutButton && onCheckout && (
        <button onClick={onCheckout} className="btn-primary w-full text-center">
          Proceed to Checkout
        </button>
      )}

      <div className="flex items-center justify-center gap-4 pt-2">
        {['🔒 Secure', '↩️ Free Returns', '📦 Fast Delivery'].map(label => (
          <span key={label} className="text-[10px] text-stone-400">{label}</span>
        ))}
      </div>
    </div>
  );
}
