import { useState } from 'react';
import { Product, Currency, CURRENCY_SYMBOLS } from '../types';
import { X, Check, ShoppingBag, Truck, Info, ShieldCheck } from 'lucide-react';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  currency: Currency;
  onAddToBag: (product: Product, size: string) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  currency,
  onAddToBag,
}: ProductDetailsModalProps) {
  if (!product) return null;

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const getPriceString = () => {
    const symbol = CURRENCY_SYMBOLS[currency];
    const val =
      currency === 'INR'
        ? product.priceINR
        : currency === 'USD'
        ? product.priceUSD
        : product.priceEUR;
    return `${symbol}${val.toLocaleString()}`;
  };

  const handleAdd = () => {
    onAddToBag(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-end animate-[fadeIn_0.25s_ease-out]"
      id="product-details-modal-overlay"
    >
      {/* Dark absolute backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />

      {/* Slideout detail panel */}
      <div className="relative w-full max-w-2xl h-full bg-white text-gray-900 overflow-y-auto flex flex-col justify-between shadow-2xl z-10 animate-[slideLeft_0.4s_ease-out]">
        
        {/* Panel Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur z-20">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-medium font-sans">
            Product details
          </span>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black p-1.5 transition-colors focus:outline-none"
            id="close-details-btn"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Panel Content Scrollable */}
        <div className="p-6 sm:p-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Gallery Left Component */}
            <div className="flex flex-col gap-3">
              <div className="aspect-square bg-gray-50 overflow-hidden border border-gray-100 select-none">
                <img
                  src={product.images[activeImgIndex]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2.5">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIndex(idx)}
                      className={`w-14 h-14 bg-gray-50 border transition-all overflow-hidden ${
                        activeImgIndex === idx ? 'border-black opacity-100' : 'border-gray-100 opacity-60 hover:opacity-100'
                      }`}
                      id={`thumb-btn-${idx}`}
                    >
                      <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Meta Details Right Component */}
            <div className="flex flex-col justify-between">
              
              <div>
                <span className="text-[9.5px] tracking-[0.3em] uppercase text-gray-400 font-semibold block mb-2 font-mono">
                  {product.category}
                </span>
                
                <h3 className="text-lg sm:text-xl font-bold tracking-wide text-gray-900 uppercase font-sans mb-3">
                  {product.name}
                </h3>
                
                <div className="font-mono text-base font-semibold text-black mb-6">
                  {getPriceString()}
                </div>

                <div className="border-t border-gray-100 pt-5 mt-5">
                  <h4 className="text-[10px] tracking-widest uppercase font-semibold text-gray-400 mb-2">Description</h4>
                  <p className="text-xs text-gray-600 leading-relaxed font-light mb-6">
                    {product.description}
                  </p>
                </div>

                {/* Size select elements */}
                <div className="mt-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] tracking-widest uppercase font-semibold text-gray-400">
                      Select Size
                    </span>
                    {product.sizes[0] !== 'ONE SIZE' && (
                      <span className="text-[10px] text-gray-400 underline cursor-pointer hover:text-black">
                        Size Chart
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`text-xs font-mono py-2.5 px-4 min-w-[48px] text-center border transition-all ${
                          selectedSize === size
                            ? 'border-black bg-black text-white font-bold'
                            : 'border-gray-100 hover:border-gray-400 text-gray-600'
                        }`}
                        id={`select-size-modal-${size}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Specs bullet tags */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="text-[10px] tracking-widest uppercase font-semibold text-gray-400 mb-3">Specifications</h4>
                <ul className="space-y-1.5">
                  {product.details.map((detail, index) => (
                    <li key={index} className="text-[11px] text-gray-500 font-light flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 flex-none" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>

        {/* Action Panel Footer */}
        <div className="border-t border-gray-100 p-6 bg-gray-50/50 flex flex-col gap-4">
          <div className="flex gap-4 items-center">
            <button
              onClick={handleAdd}
              disabled={justAdded}
              className={`flex-1 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 border focus:outline-none flex items-center justify-center gap-2 ${
                justAdded
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : 'bg-black border-black text-white hover:bg-neutral-800'
              }`}
              id="add-to-bag-modal-btn"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Added to bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-white" />
                  <span>Add to bag</span>
                </>
              )}
            </button>
          </div>

          {/* Luxury benefits bar */}
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-gray-400 uppercase tracking-wider pt-1.5">
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-4 h-4 text-gray-400 stroke-[1.2]" />
              <span>Free Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-x border-gray-100">
              <ShieldCheck className="w-4 h-4 text-gray-400 stroke-[1.2]" />
              <span>Authentic Fabric</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Info className="w-4 h-4 text-gray-400 stroke-[1.2]" />
              <span>Vol. IV Edition.</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
