export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export const calculateDiscount = (original: number, current: number): number => {
  return Math.round(((original - current) / original) * 100);
};

export const generateOrderId = (): string => {
  return 'SW' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
};

export const getEstimatedDelivery = (): string => {
  const date = new Date();
  date.setDate(date.getDate() + Math.floor(Math.random() * 3) + 3);
  return date.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' });
};

export const clsx = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};
