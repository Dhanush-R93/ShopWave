# 🛍️ ShopWave — Premium eCommerce Frontend

A production-level eCommerce frontend built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS v4**, **Zustand**, and **Framer Motion**.

---

## ✨ Features

### Pages
| Page | Route |
|------|-------|
| 🏠 Home | `/` |
| 📦 Products Listing | `/products` |
| 🔍 Product Detail | `/products/[id]` |
| 🛒 Cart | `/cart` |
| 💳 Checkout | `/checkout` |
| ✅ Order Success | `/order-success` |
| ❤️ Wishlist | `/wishlist` |

### Functionality
- **Add to Cart** with quantity control
- **Remove from Cart** with toast notifications
- **Update Quantities** (min 1, max stock)
- **Cart Persistence** via `localStorage` (Zustand persist middleware)
- **Wishlist** — add/remove, move to cart
- **Product Search** — fuzzy match on name, description, tags
- **Filters** — category, price range, minimum rating
- **Sorting** — featured, price asc/desc, rating, newest
- **Simulated Checkout** — address form + card/UPI/COD payment
- **Order Success** page with full order summary
- **Dark Mode** — system preference + manual toggle
- **Loading Skeletons** — shimmer placeholders during data load
- **Breadcrumb Navigation** on all inner pages
- **Responsive** — mobile-first, works on all screen sizes
- **Toast Notifications** for cart/wishlist actions

### Tech Stack
- **Next.js 14** (App Router, Server + Client Components)
- **TypeScript** — fully typed throughout
- **Tailwind CSS v4** — CSS-first config
- **Zustand** — cart & wishlist state with localStorage persistence
- **Framer Motion** — page animations, card reveals, hero transitions
- **react-hot-toast** — non-intrusive notifications
- **lucide-react** — consistent icon set

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Folder Structure

```
shopwave/
├── app/                        # Next.js App Router pages
│   ├── page.tsx               # Home
│   ├── layout.tsx             # Root layout (Navbar, Footer, Toaster)
│   ├── globals.css            # Global styles + Tailwind v4 import
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── order-success/page.tsx
│   ├── wishlist/page.tsx
│   └── products/
│       ├── page.tsx           # Listing with filters
│       └── [id]/page.tsx      # Product detail
├── components/
│   ├── layout/                # Navbar, Footer, ThemeProvider
│   ├── product/               # ProductCard, ProductGrid
│   ├── cart/                  # CartItem, OrderSummary
│   ├── checkout/              # CheckoutForm
│   └── ui/                    # Breadcrumb, StarRating, Skeleton
├── lib/
│   ├── products.ts            # Mock data + data access helpers
│   └── utils.ts               # formatPrice, calculateDiscount, etc.
├── store/
│   └── index.ts               # Zustand cart + wishlist stores
└── types/
    └── index.ts               # All TypeScript interfaces
```

---

## 🎨 Design Highlights

- **Typography**: Playfair Display (headings) + DM Sans (body)
- **Color Palette**: Warm stone neutrals + vibrant orange accent
- **Animations**: Hero carousel auto-play, staggered card reveals, add-to-cart feedback
- **Dark Mode**: Full dark theme with smooth toggle
- **Mobile**: Collapsible navbar, mobile filter drawer, touch-friendly controls

---

## 📦 Mock Data

12 products across 7 categories: Electronics, Fashion, Home & Living, Beauty, Sports, Books, Toys.

Each product includes: id, name, price, originalPrice, images, description, category, rating, reviewCount, stock, badge, tags, and reviews.

---

## 🔧 Customization

- **Add products**: Edit `lib/products.ts`
- **Change colors**: Update CSS variables in `app/globals.css`
- **Add categories**: Edit `CATEGORIES` in `types/index.ts`
- **Change currency**: Edit `formatPrice()` in `lib/utils.ts`
