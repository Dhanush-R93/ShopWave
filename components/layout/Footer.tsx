'use client';

import Link from 'next/link';
import { Zap, Globe, Rss, Mail, Tv, Radio } from 'lucide-react';
import { useState } from 'react';

const footerLinks = {
  Shop: [
    { href: '/products', label: 'All Products' },
    { href: '/products?category=Electronics', label: 'Electronics' },
    { href: '/products?category=Fashion', label: 'Fashion' },
    { href: '/products?category=Home %26 Living', label: 'Home & Living' },
  ],
  Company: [
    { href: '#', label: 'About Us' },
    { href: '#', label: 'Careers' },
    { href: '#', label: 'Press' },
    { href: '#', label: 'Blog' },
  ],
  Support: [
    { href: '#', label: 'Help Center' },
    { href: '#', label: 'Returns' },
    { href: '#', label: 'Track Order' },
    { href: '#', label: 'Contact Us' },
  ],
};

const socials = [
  { Icon: Globe, href: '#', label: 'Website' },
  { Icon: Radio, href: '#', label: 'Twitter' },
  { Icon: Tv, href: '#', label: 'YouTube' },
  { Icon: Rss, href: '#', label: 'RSS' },
];

export function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Shop<span className="text-orange-400">Wave</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Discover premium products curated for modern living. Quality you can trust, delivered to your door.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 px-4 py-2.5 text-sm bg-stone-900 rounded-xl outline-none text-stone-200 placeholder-stone-600 border border-stone-800 focus:border-orange-500 transition-colors"
              />
              <button className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-1.5">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-semibold text-white mb-4 text-sm">{section}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm hover:text-orange-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-600">© 2024 ShopWave. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label}
                className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
