import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    price: 24999,
    originalPrice: 34990,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&q=80',
    ],
    description: 'Industry-leading noise canceling with Dual Noise Sensor technology. Next-level music with 8 microphones for crystal clear calls. Up to 30 hours battery life with quick charging.',
    category: 'Electronics',
    rating: 4.8,
    reviewCount: 2847,
    stock: 15,
    badge: 'Best Seller',
    tags: ['wireless', 'noise-canceling', 'premium', 'sony'],
    reviews: [
      { id: 'r1', author: 'Arjun M.', avatar: 'https://i.pravatar.cc/40?img=1', rating: 5, comment: 'Absolutely incredible noise canceling. Best headphones I\'ve ever owned!', date: '2024-12-15', verified: true },
      { id: 'r2', author: 'Priya S.', avatar: 'https://i.pravatar.cc/40?img=5', rating: 5, comment: 'Crystal clear audio and the comfort is unmatched for long sessions.', date: '2024-12-10', verified: true },
      { id: 'r3', author: 'Rohit K.', avatar: 'https://i.pravatar.cc/40?img=3', rating: 4, comment: 'Great headphones but a bit pricey. Worth it if you can afford it.', date: '2024-11-28', verified: false },
    ],
  },
  {
    id: '2',
    name: 'Apple MacBook Air M3 13"',
    price: 114900,
    originalPrice: 124900,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
      'https://images.unsplash.com/photo-1611186871525-a6e9e9da18d7?w=600&q=80',
    ],
    description: 'Supercharged by the M3 chip. The thinnest and lightest MacBook Air ever. Up to 18 hours battery life. 13.6‑inch Liquid Retina display. MagSafe charging.',
    category: 'Electronics',
    rating: 4.9,
    reviewCount: 5210,
    stock: 8,
    badge: 'New',
    tags: ['laptop', 'apple', 'M3', 'ultralight'],
    reviews: [
      { id: 'r4', author: 'Sneha R.', avatar: 'https://i.pravatar.cc/40?img=9', rating: 5, comment: 'Blazing fast and the battery lasts all day. Perfect for work.', date: '2024-12-18', verified: true },
      { id: 'r5', author: 'Vikram P.', avatar: 'https://i.pravatar.cc/40?img=12', rating: 5, comment: 'Best laptop I\'ve owned. M3 chip is a beast.', date: '2024-12-05', verified: true },
    ],
  },
  {
    id: '3',
    name: 'Nike Air Max 270 React',
    price: 9995,
    originalPrice: 12995,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80',
    ],
    description: 'Combining two of Nike\'s biggest innovations, the Air Max 270 React brings together style and comfort. Features a large heel Air unit and React foam cushioning.',
    category: 'Fashion',
    rating: 4.6,
    reviewCount: 1892,
    stock: 42,
    badge: 'Sale',
    tags: ['sneakers', 'nike', 'running', 'fashion'],
    reviews: [
      { id: 'r6', author: 'Aarav J.', avatar: 'https://i.pravatar.cc/40?img=7', rating: 5, comment: 'Super comfortable! Wore them all day and my feet still feel great.', date: '2024-12-12', verified: true },
      { id: 'r7', author: 'Kavya N.', avatar: 'https://i.pravatar.cc/40?img=15', rating: 4, comment: 'Beautiful design. The cushioning is excellent.', date: '2024-11-30', verified: true },
    ],
  },
  {
    id: '4',
    name: 'Samsung 65" QLED 4K Smart TV',
    price: 89990,
    originalPrice: 109990,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=600&q=80',
    ],
    description: 'Quantum HDR, Quantum Processor 4K, Object Tracking Sound+. Gaming Hub, Neo Quantum HDR+ technology delivers breathtaking brightness and depth.',
    category: 'Electronics',
    rating: 4.7,
    reviewCount: 3421,
    stock: 5,
    badge: 'Hot Deal',
    tags: ['tv', '4K', 'samsung', 'QLED'],
    reviews: [
      { id: 'r8', author: 'Manish T.', avatar: 'https://i.pravatar.cc/40?img=20', rating: 5, comment: 'Picture quality is mind-blowing. Gaming mode is ultra smooth.', date: '2024-12-14', verified: true },
    ],
  },
  {
    id: '5',
    name: 'Dyson Airwrap Multi-Styler',
    price: 44900,
    originalPrice: 49900,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80',
    ],
    description: 'Styles and dries simultaneously with no extreme heat. Uses the Coanda effect to attract and wrap hair. Includes a range of attachments for different hair types.',
    category: 'Beauty',
    rating: 4.5,
    reviewCount: 987,
    stock: 20,
    tags: ['dyson', 'hair', 'beauty', 'styling'],
    reviews: [
      { id: 'r9', author: 'Pooja L.', avatar: 'https://i.pravatar.cc/40?img=25', rating: 5, comment: 'Game changer for my hair! Worth every rupee.', date: '2024-12-08', verified: true },
    ],
  },
  {
    id: '6',
    name: 'Levi\'s 511 Slim Fit Jeans',
    price: 2999,
    originalPrice: 4999,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80',
    ],
    description: 'Classic Levi\'s 511 slim fit jeans. Sits below waist, slim from hip to ankle. Made with stretch denim for comfort. Available in multiple washes.',
    category: 'Fashion',
    rating: 4.4,
    reviewCount: 6721,
    stock: 100,
    badge: 'Top Rated',
    tags: ['jeans', 'levis', 'denim', 'slim-fit'],
    reviews: [
      { id: 'r10', author: 'Rahul D.', avatar: 'https://i.pravatar.cc/40?img=30', rating: 4, comment: 'Great fit and quality. Perfect for casual and semi-formal occasions.', date: '2024-12-01', verified: true },
    ],
  },
  {
    id: '7',
    name: 'IKEA KALLAX Shelf Unit',
    price: 5990,
    originalPrice: 7490,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    ],
    description: 'Versatile shelf unit that can be used as room divider or sideboard. Sturdy and durable with a clean, minimalist design. Multiple configurations possible.',
    category: 'Home & Living',
    rating: 4.3,
    reviewCount: 4502,
    stock: 30,
    tags: ['ikea', 'shelf', 'storage', 'furniture'],
    reviews: [
      { id: 'r11', author: 'Ananya B.', avatar: 'https://i.pravatar.cc/40?img=35', rating: 5, comment: 'Looks great in my living room. Easy to assemble.', date: '2024-11-25', verified: true },
    ],
  },
  {
    id: '8',
    name: 'Yoga Mat Premium Non-Slip',
    price: 1499,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1601925228843-aabc2e5c0f38?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1601925228843-aabc2e5c0f38?w=600&q=80',
    ],
    description: 'Professional-grade yoga mat with superior grip and cushioning. Made from eco-friendly TPE material. 6mm thickness for joint support. Includes carrying strap.',
    category: 'Sports',
    rating: 4.6,
    reviewCount: 2103,
    stock: 75,
    tags: ['yoga', 'fitness', 'sports', 'wellness'],
    reviews: [
      { id: 'r12', author: 'Divya K.', avatar: 'https://i.pravatar.cc/40?img=40', rating: 5, comment: 'Perfect grip and cushioning. Love the thickness!', date: '2024-12-02', verified: true },
    ],
  },
  {
    id: '9',
    name: 'Atomic Habits by James Clear',
    price: 499,
    originalPrice: 799,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    ],
    description: 'The #1 New York Times bestseller. A revolutionary system to get 1% better every day. Learn how tiny changes in habits can lead to remarkable results.',
    category: 'Books',
    rating: 4.9,
    reviewCount: 18420,
    stock: 200,
    badge: 'Bestseller',
    tags: ['self-help', 'habits', 'productivity', 'non-fiction'],
    reviews: [
      { id: 'r13', author: 'Kiran R.', avatar: 'https://i.pravatar.cc/40?img=45', rating: 5, comment: 'Life-changing book. Must read for everyone!', date: '2024-12-20', verified: true },
    ],
  },
  {
    id: '10',
    name: 'LEGO Technic Bugatti Chiron',
    price: 14999,
    originalPrice: 18999,
    image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&q=80',
    ],
    description: '3599 pieces. 1:8 scale replica of the iconic Bugatti Chiron. Features working 8-speed gearbox, W16 engine with moving pistons, and aerodynamic rear spoiler.',
    category: 'Toys',
    rating: 4.8,
    reviewCount: 743,
    stock: 12,
    badge: 'Premium',
    tags: ['lego', 'technic', 'car', 'collector'],
    reviews: [
      { id: 'r14', author: 'Suresh M.', avatar: 'https://i.pravatar.cc/40?img=50', rating: 5, comment: 'Incredible build experience. A masterpiece when completed!', date: '2024-12-10', verified: true },
    ],
  },
  {
    id: '11',
    name: 'Philips Hue Smart Bulb Starter Kit',
    price: 5999,
    originalPrice: 7999,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    ],
    description: '4 smart bulbs + bridge. 16 million colors. Voice control with Alexa, Google Assistant, Siri. App control from anywhere. Set routines and automation.',
    category: 'Home & Living',
    rating: 4.5,
    reviewCount: 1567,
    stock: 25,
    tags: ['smart-home', 'lighting', 'philips', 'IoT'],
    reviews: [
      { id: 'r15', author: 'Nandini V.', avatar: 'https://i.pravatar.cc/40?img=55', rating: 5, comment: 'Transformed my home ambiance. Works perfectly with Alexa.', date: '2024-11-28', verified: true },
    ],
  },
  {
    id: '12',
    name: 'Adidas Ultraboost 23 Running Shoes',
    price: 12999,
    originalPrice: 16999,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
    ],
    description: 'BOOST midsole returns energy with every stride. Primeknit upper adapts to your foot. Continental rubber outsole for superior grip. Designed for long distance running.',
    category: 'Sports',
    rating: 4.7,
    reviewCount: 3892,
    stock: 35,
    tags: ['adidas', 'running', 'ultraboost', 'shoes'],
    reviews: [
      { id: 'r16', author: 'Amit C.', avatar: 'https://i.pravatar.cc/40?img=60', rating: 5, comment: 'Best running shoes! My marathon times have improved significantly.', date: '2024-12-15', verified: true },
    ],
  },
];

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.badge).slice(0, 6);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'All') return products;
  return products.filter(p => p.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getRelatedProducts = (product: Product): Product[] => {
  return products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
};

export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
};
