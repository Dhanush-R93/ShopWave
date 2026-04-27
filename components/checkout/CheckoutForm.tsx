'use client';

import { useState } from 'react';
import { CreditCard, Smartphone, Truck } from 'lucide-react';
import { ShippingAddress, PaymentInfo } from '@/types';

interface CheckoutFormProps {
  onSubmit: (data: { address: ShippingAddress; payment: PaymentInfo }) => void;
  loading: boolean;
}

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'cod', label: 'Cash on Delivery', icon: Truck },
] as const;

const INDIAN_STATES = [
  'Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala',
  'Maharashtra', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
];

export function CheckoutForm({ onSubmit, loading }: CheckoutFormProps) {
  const [address, setAddress] = useState<ShippingAddress>({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'India',
  });
  const [payment, setPayment] = useState<PaymentInfo>({ method: 'card' });
  const [cardNumber, setCardNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      address,
      payment: { ...payment, cardLast4: cardNumber.slice(-4) || undefined },
    });
  };

  const set = (key: keyof ShippingAddress) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setAddress(prev => ({ ...prev, [key]: e.target.value }));

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Shipping */}
      <div className="card p-6">
        <h3 className="font-bold text-lg mb-5 flex items-center gap-2">
          <span className="w-7 h-7 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
          Shipping Address
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'First Name', key: 'firstName', type: 'text', required: true },
            { label: 'Last Name', key: 'lastName', type: 'text', required: true },
            { label: 'Email', key: 'email', type: 'email', required: true },
            { label: 'Phone', key: 'phone', type: 'tel', required: true },
          ].map(field => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
                {field.label}
              </label>
              <input
                type={field.type}
                required={field.required}
                value={address[field.key as keyof ShippingAddress]}
                onChange={set(field.key as keyof ShippingAddress)}
                className="input-field"
              />
            </div>
          ))}

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
              Address
            </label>
            <input
              type="text"
              required
              value={address.address}
              onChange={set('address')}
              className="input-field"
              placeholder="Street address, apartment, etc."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
              City
            </label>
            <input required value={address.city} onChange={set('city')} className="input-field" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
              State
            </label>
            <select required value={address.state} onChange={set('state')} className="input-field">
              <option value="">Select state</option>
              {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
              PIN Code
            </label>
            <input required value={address.zip} onChange={set('zip')} className="input-field" maxLength={6} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
              Country
            </label>
            <input value="India" disabled className="input-field opacity-60 cursor-not-allowed" />
          </div>
        </div>
      </div>

      {/* Payment */}
      <div className="card p-6">
        <h3 className="font-bold text-lg mb-5 flex items-center gap-2">
          <span className="w-7 h-7 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
          Payment Method
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setPayment({ method: id })}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                payment.method === id
                  ? 'border-orange-500 bg-orange-50 dark:bg-orange-950'
                  : 'border-stone-200 dark:border-stone-700 hover:border-stone-300'
              }`}
            >
              <Icon className={`w-5 h-5 ${payment.method === id ? 'text-orange-500' : 'text-stone-500'}`} />
              <span className={`text-sm font-medium ${payment.method === id ? 'text-orange-700 dark:text-orange-300' : 'text-stone-700 dark:text-stone-300'}`}>
                {label}
              </span>
            </button>
          ))}
        </div>

        {payment.method === 'card' && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
                Card Number
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                placeholder="1234 5678 9012 3456"
                className="input-field"
                maxLength={16}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">Expiry</label>
                <input type="text" placeholder="MM/YY" className="input-field" maxLength={5} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">CVV</label>
                <input type="text" placeholder="•••" className="input-field" maxLength={4} />
              </div>
            </div>
          </div>
        )}

        {payment.method === 'upi' && (
          <div>
            <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
              UPI ID
            </label>
            <input type="text" placeholder="yourname@upi" className="input-field" />
          </div>
        )}

        {payment.method === 'cod' && (
          <div className="bg-amber-50 dark:bg-amber-950 rounded-xl p-4 text-sm text-amber-700 dark:text-amber-300">
            💵 Pay in cash when your order arrives. Additional ₹40 COD charge applies.
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Processing Order...
          </>
        ) : (
          '🎉 Place Order'
        )}
      </button>
    </form>
  );
}
