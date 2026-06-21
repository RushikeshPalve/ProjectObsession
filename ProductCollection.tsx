import { useState } from 'react';
import { motion } from 'motion/react';
import { Product, Currency, CURRENCY_SYMBOLS, EXCHANGE_RATES } from '../types';
import { PRODUCTS } from '../data';
import { ShoppingBag, Eye, ArrowRight, ArrowDownUp } from 'lucide-react';

interface ProductCollectionProps {
  currency: Currency;
  onProductClick: (product: Product) => void;
  onAddQuickCart: (product: Product, size: string) => void;
}

export default function ProductCollection({
  currency,
  onProductClick,
  onAddQuickCart,
}: ProductCollectionProps) {
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  // Filters logic
  // Categories extraction
  const categories = ['ALL', 'TRUTH COLLECTION', 'ACCESSORIES'];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedFilter === 'ALL') return true;
    return p.category === selectedFilter;
  });

  // Soritng logic
  const getConvertedPrice = (p: Product) => {
    if (currency === 'INR') return p.priceINR;
    if (currency === 'USD') return p.priceUSD;
    return p.priceEUR;
  };

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const pA = getConvertedPrice(a);
    const pB = getConvertedPrice(b);
    if (sortBy === 'price-asc') return pA - pB;
    if (sortBy === 'price-desc') return pB - pA;
    return 0; // default order
  });

  const getPriceString = (p: Product) => {
    const symbol = CURRENCY_SYMBOLS[currency];
    const converted = getConvertedPrice(p);
    return `${symbol}${converted.toLocaleString()}`;
  };

  return (
    <section className="bg-black text-white py-16 px-6 sm:px-8 max-w-7xl mx-auto" id="truth-collection-section">
      
      {/* Title block with subtle sub-labels */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-baseline justify-between border-b border-neutral-800 pb-6 mb-10 gap-4"
      >
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-stone-400 font-medium block mb-1">
            EXPLORE THE EDITION
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-white font-sans">
            TRUTH COLLECTION
          </h2>
          <p className="text-[10.5px] text-stone-400 tracking-[0.14em] uppercase font-light mt-1.5 select-none leading-relaxed">
            Custom-curated designer clothing with deep lifestyle narratives
          </p>
        </div>

        {/* Filter categories tabs & sorting select side-by-side */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          {/* Categories selectors */}
          <div className="flex items-center gap-1.5 border border-neutral-800 p-1 bg-neutral-900/40">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-3 py-1.5 text-[10.5px] uppercase tracking-wider font-light transition-all ${
                  selectedFilter === cat
                    ? 'bg-white text-black font-medium'
                    : 'text-stone-400 hover:text-white'
                }`}
                id={`filter-${cat.toLowerCase().replace(' ', '-')}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="relative flex items-center gap-1.5 border border-neutral-800 px-3 py-1.5 text-[10.5px] bg-neutral-900">
            <ArrowDownUp className="w-3.5 h-3.5 text-stone-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-white outline-none uppercase tracking-wider font-light text-stone-300 hover:text-white cursor-pointer py-0.5"
              id="product-sort-select"
            >
              <option value="default" className="bg-neutral-900 text-white">Default Order</option>
              <option value="price-asc" className="bg-neutral-900 text-white">Price: Low to High</option>
              <option value="price-desc" className="bg-neutral-900 text-white">Price: High to Low</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Grid framework */}
      {sortedProducts.length === 0 ? (
        <div className="border border-dashed border-neutral-800 py-20 text-center text-stone-500 tracking-wider uppercase text-xs">
          No pieces match the selection constraints.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-neutral-800">
          {sortedProducts.map((p, index) => {
            const isHovered = hoveredProduct === p.id;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-55px" }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.16, 1, 0.3, 1],
                  delay: (index % 3) * 0.08
                }}
                className="group relative border-r border-b border-neutral-800 bg-neutral-950 p-4 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:bg-neutral-900/40 hover:shadow-2xl hover:shadow-black/70 z-10"
                onMouseEnter={() => setHoveredProduct(p.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                id={`product-card-${p.id}`}
              >
                {/* Image display */}
                <div 
                  className="aspect-square bg-neutral-900 overflow-hidden relative cursor-pointer"
                  onClick={() => onProductClick(p)}
                >
                  <img
                    src={isHovered && p.images[1] ? p.images[1] : p.images[0]}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform duration-1000 ease-out group-hover:scale-105"
                  />
                  
                  {/* Quick badges - beautiful white badge on dark item image */}
                  <span className="absolute top-3 left-3 bg-white text-black text-[9px] uppercase tracking-widest font-semibold px-2 py-1 select-none">
                    {p.category.split(' ')[0]}
                  </span>

                  {/* Aesthetic quick hover menu strip */}
                  <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onProductClick(p);
                      }}
                      className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-all transform translate-y-3 group-hover:translate-y-0 duration-300 focus:outline-none"
                      title="View details"
                      id={`view-details-${p.id}`}
                    >
                      <Eye className="w-4 h-4 stroke-[1.5]" />
                    </button>
                    {p.sizes[0] === 'ONE SIZE' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddQuickCart(p, 'ONE SIZE');
                        }}
                        className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-all transform translate-y-3 group-hover:translate-y-0 duration-300 focus:outline-none"
                        title="Add to cart"
                        id={`add-quick-cart-${p.id}`}
                      >
                        <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Product Name / Price */}
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div className="cursor-pointer" onClick={() => onProductClick(p)}>
                    <h3 className="text-white font-sans font-medium text-xs sm:text-sm tracking-wider hover:text-stone-300 transition-colors uppercase">
                      {p.name}
                    </h3>
                    <p className="text-[11.5px] text-stone-400 font-mono tracking-widest uppercase mt-1">
                      {p.sizes.join(' / ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold tracking-wider text-white font-mono">
                      {getPriceString(p)}
                    </span>
                  </div>
                </div>

                {/* Size quick selectors if multiple sizes */}
                {p.sizes.length > 1 && (
                  <div className="mt-4 border-t border-neutral-900 pt-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-stone-400 uppercase tracking-widest">
                        Quick Add
                      </span>
                      <div className="flex gap-1">
                        {p.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => onAddQuickCart(p, size)}
                            className="border border-neutral-800 hover:border-white text-[10px] font-mono text-stone-400 hover:text-white w-7 h-7 flex items-center justify-center transition-all bg-neutral-900/60"
                            id={`add-${p.id}-${size.toLowerCase()}`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
