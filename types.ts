export interface Product {
  id: string;
  name: string;
  priceINR: number;
  priceUSD: number;
  priceEUR: number;
  category: string;
  description: string;
  images: string[];
  sizes: string[];
  details: string[];
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  content: string;
  summary: string;
  image: string;
  images?: string[];
}

export type Currency = 'INR' | 'USD' | 'EUR';

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
};

export const EXCHANGE_RATES: Record<Currency, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
};
