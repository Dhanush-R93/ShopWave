'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { getFeaturedProducts } from '@/lib/products';
import { CATEGORIES } from '@/types';

const HERO_PRODUCTS = [
  {
    headline: 'Premium Tech',
    subheadline: 'Discover the future',
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
    color: 'from-slate-900 to-blue-950',
    badge: 'New Arrivals',
    cta: 'Electronics',
  },
  {
    headline: 'Curated Fashion',
    subheadline: 'Style that speaks',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    color: 'from-stone-900 to-orange-950',
    badge: 'Trending Now',
    cta: 'Fashion',
  },
  {
    headline: 'Home Essentials',
    subheadline: 'Transform your space',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    color: 'from-emerald-950 to-stone-900',
    badge: 'Up to 40% Off',
    cta: 'Home & Living',
  },
];

const FEATURES = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹999' },
  { icon: Shield, title: 'Secure Payment', desc: '100% protected transactions' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '30-day hassle-free returns' },
  { icon: Star, title: 'Top Rated', desc: 'Curated quality products' },
];

const CATEGORY_ICONS: Record<string, string> = {
  Electronics: '⚡',
  Fashion: '👗',
  'Home & Living': '🏡',
  Beauty: '✨',
  Sports: '🏃',
  Books: '📚',
  Toys: '🎮',
};

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const featured = getFeaturedProducts();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex(i => (i + 1) % HERO_PRODUCTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const hero = HERO_PRODUCTS[heroIndex];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-b-3xl">
        <motion.div
          key={heroIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className={`bg-gradient-to-br ${hero.color} min-h-[480px] md:min-h-[560px] flex items-center`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid md:grid-cols-2 gap-8 py-16 items-center">
            <div className="text-white space-y-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm font-medium"
              >
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
                {hero.badge}
              </motion.div>

              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-6xl font-bold leading-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {hero.headline}
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-white/70"
              >
                {hero.subheadline}
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-3"
              >
                <Link
                  href={`/products?category=${hero.cta}`}
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all backdrop-blur"
                >
                  View All
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative h-64 md:h-80 hidden md:block"
            >
              <Image
                src={hero.img}
                alt={hero.headline}
                fill
                className="object-cover rounded-2xl shadow-2xl"
                priority
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {HERO_PRODUCTS.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === heroIndex ? 'w-8 bg-orange-400' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            Shop by Category
          </h2>
          <Link href="/products" className="text-sm text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1">
            All categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {CATEGORIES.filter(c => c !== 'All').map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/products?category=${cat}`}
                className="flex flex-col items-center gap-2 p-4 card hover:shadow-md hover:-translate-y-1 transition-all group"
              >
                <span className="text-2xl group-hover:scale-125 transition-transform">
                  {CATEGORY_ICONS[cat] || '🛍️'}
                </span>
                <span className="text-xs font-semibold text-center text-stone-700 dark:text-stone-300">
                  {cat}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Featured Products
            </h2>
            <p className="text-sm text-stone-500 mt-1">Handpicked for you</p>
          </div>
          <Link href="/products" className="text-sm text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={featured} loading={loading} />
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card p-5 flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 bg-orange-50 dark:bg-orange-950 rounded-xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="font-semibold text-stone-800 dark:text-stone-200 text-sm">{title}</p>
                <p className="text-xs text-stone-500 mt-0.5">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Banner CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Get 20% Off Your First Order
          </h2>
          <p className="text-orange-100 mb-6">Sign up and discover the ShopWave difference</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-xl text-stone-900 placeholder-stone-400 outline-none text-sm"
            />
            <button className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-xl transition-colors whitespace-nowrap">
              Get Discount
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
