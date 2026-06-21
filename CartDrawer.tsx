import { useState, FormEvent } from 'react';
import { Product, Currency, CURRENCY_SYMBOLS } from '../types';
import { X, Trash2, Minus, Plus, CreditCard, ShoppingBag, Gift, Truck } from 'lucide-react';
import { saveSubmission } from '../lib/supabaseClient';

interface CartItem {
  id: string; // combination of product ID and size
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  currency: Currency;
  onUpdateQty: (itemId: string, diff: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  currency,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'success'>('cart');
  
  // Checkout details form state
  const [fullName, setFullName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  if (!isOpen) return null;

  // Pricing math utils
  const getProductPrice = (product: Product) => {
    if (currency === 'INR') return product.priceINR;
    if (currency === 'USD') return product.priceUSD;
    return product.priceEUR;
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + getProductPrice(item.product) * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();

  // Delivery limit in corresponding currencies
  const getFreeDeliveryLimit = () => {
    if (currency === 'INR') return 15000;
    if (currency === 'USD') return 200;
    return 180;
  };

  const getShippingFee = () => {
    if (subtotal === 0) return 0;
    const limit = getFreeDeliveryLimit();
    if (subtotal >= limit) return 0;
    
    if (currency === 'INR') return 500;
    if (currency === 'USD') return 15;
    return 12;
  };

  const shippingFee = getShippingFee();
  
  const discountMultiplier = appliedPromo === 'RISK_VANGUARD' ? 0.15 : 0;
  const discountAmount = subtotal * discountMultiplier;
  
  const totalAmount = subtotal - discountAmount + shippingFee;

  const symbol = CURRENCY_SYMBOLS[currency];

  const handleApplyPromo = () => {
    setPromoError('');
    if (promoCode.trim().toUpperCase() === 'RISK_VANGUARD') {
      setAppliedPromo('RISK_VANGUARD');
      setPromoCode('');
    } else {
      setPromoError('Invalid promo code');
    }
  };

  const handleTriggerCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStep('details');
  };

  const handleCompletePayment = async (e: FormEvent) => {
    e.preventDefault();
    setCheckoutError('');
    if (!fullName || !shippingAddress) {
      setCheckoutError('Please populate all delivery fields.');
      return;
    }
    setCheckingOut(true);
    
    try {
      const itemsString = cart.map(i => `${i.product.name} (${i.size}) x${i.quantity}`).join(', ');
      await saveSubmission({
        name: fullName.trim(),
        email: 'checkout@obsession.in', // fallback since checkout is guest-oriented
        message: `Order checkout containing: ${itemsString}. Shipping to: ${shippingAddress}. Mock Card used: xxxx xxxx xxxx ${cardNumber.slice(-4) || 'simulated'}`,
        source: 'cart_checkout'
      });
    } catch (err) {
      console.error('Failed to submit checkout details to Supabase:', err);
    } finally {
      setCheckingOut(false);
      setCheckoutStep('success');
    }
  };

  const handleResetCheckout = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex justify-end animate-[fadeIn_0.22s_ease-out]"
      id="cart-drawer-overlay"
    >
      {/* Absolute dark screen back */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Slideout right viewport */}
      <div className="relative w-full max-w-md h-full bg-white text-gray-900 flex flex-col justify-between shadow-2xl z-10 animate-[slideLeft_0.35s_cubic-bezier(0.16,1,0.3,1)]">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-xs z-20 select-none">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold font-sans text-gray-900">
              Shopping bag ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black p-1.5 transition-colors focus:outline-none"
            id="close-cart-btn"
            aria-label="Close cart drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Inner Step Views */}
        {checkoutStep === 'cart' && (
          <>
            {/* View 1: Main shopping bag collection view */}
            <div className="p-6 overflow-y-auto flex-1 space-y-5 no-scrollbar">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center select-none">
                  <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4 border border-gray-100">
                    <ShoppingBag className="w-6 h-6 text-gray-300 stroke-[1.2]" />
                  </div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-gray-700 mb-1">
                    Your bag is empty
                  </h4>
                  <p className="text-[11px] text-gray-400 max-w-[200px] leading-relaxed font-light">
                    Add high-end pieces from the Truth Collection to formulate your catalog.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex gap-4 border border-gray-100 p-3 bg-white"
                      id={`cart-item-${item.id}`}
                    >
                      {/* Product Thumbnail */}
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 overflow-hidden flex-none">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover" 
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="text-[12px] font-semibold text-gray-900 uppercase tracking-wider line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-gray-300 hover:text-red-500 p-1 transition-colors focus:outline-none"
                              id={`remove-item-btn-${item.id}`}
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <p className="text-[10px] text-gray-400 font-mono uppercase mt-0.5">
                            SIZE: {item.size}
                          </p>
                        </div>

                        <div className="flex justify-between items-center mt-2.5">
                          {/* Quantity control badge */}
                          <div className="flex items-center border border-gray-150">
                            <button
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="px-2 py-0.5 text-gray-400 hover:text-black focus:outline-none disabled:opacity-30"
                              disabled={item.quantity <= 1}
                              id={`qty-minus-${item.id}`}
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="px-2 py-0.5 text-xs font-mono text-gray-900 text-center min-w-[20px]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="px-2 py-0.5 text-gray-400 hover:text-black focus:outline-none"
                              id={`qty-plus-${item.id}`}
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>

                          {/* Item Price */}
                          <span className="text-xs sm:text-xs font-bold text-black font-mono">
                            {symbol}{(getProductPrice(item.product) * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Calculations and CTA bottom panel */}
            {cart.length > 0 && (
              <div className="border-t border-gray-100 p-6 bg-gray-50/50 space-y-4">
                
                {/* Shipping Limit Announcement */}
                <div className="flex items-center gap-2 bg-white border border-gray-100 p-2.5 px-3 text-[10.5px]">
                  <Truck className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-500">
                    {subtotal >= getFreeDeliveryLimit() ? (
                      <span className="text-emerald-600 font-medium uppercase tracking-wider">Congratulations! Free Expedited Delivery Applied.</span>
                    ) : (
                      <>
                        Add <span className="font-semibold text-black font-mono">{symbol}{(getFreeDeliveryLimit() - subtotal).toLocaleString()}</span> more for <span className="font-semibold text-black uppercase">Free Delivery</span>.
                      </>
                    )}
                  </span>
                </div>

                {/* Promo Code Expand Block */}
                <div className="border-y border-gray-150 py-3.5 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. RISK_VANGUARD)"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value);
                        if (promoError) setPromoError('');
                      }}
                      className="flex-1 bg-white border border-gray-200 px-3 py-2 text-xs placeholder-gray-400 font-mono tracking-wider outline-none focus:border-black"
                      id="promo-code-input"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-stone-900 hover:bg-black text-[10.5px] uppercase font-bold tracking-wider text-white transition-colors"
                      id="apply-promo-btn"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-red-500 text-[10px] uppercase font-light tracking-wide">{promoError}</p>
                  )}
                  {appliedPromo && (
                    <p className="text-emerald-600 text-[10.5px] uppercase font-medium tracking-wide flex items-center gap-1.5 font-mono">
                      <Gift className="w-3.5 h-3.5" /> Code [ {appliedPromo} ] Applied successfully: -15% off!
                    </p>
                  )}
                </div>

                {/* Subtotal table math */}
                <div className="space-y-1.5 text-xs text-gray-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-gray-900 font-semibold">{symbol}{subtotal.toLocaleString()}</span>
                  </div>
                  
                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-600 font-mono font-medium">
                      <span>Privilege Access Discount (-15%)</span>
                      <span>-{symbol}{discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery Insurance Fee</span>
                    <span className="font-mono text-gray-900">
                      {shippingFee === 0 ? (
                        <span className="text-emerald-600 font-semibold uppercase text-[10.5px]">FREE</span>
                      ) : (
                        `${symbol}${shippingFee}`
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-gray-150 pt-2.5 text-sm text-black font-semibold">
                    <span className="uppercase tracking-wider">Total amount</span>
                    <span className="font-mono">{symbol}{totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Checkout core redirect CTA */}
                <button
                  onClick={handleTriggerCheckout}
                  className="w-full py-4 bg-black hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 mt-2"
                  id="checkout-trigger-btn"
                >
                  <CreditCard className="w-4 h-4 text-white" />
                  <span>Proceed to Checkout</span>
                </button>
              </div>
            )}
          </>
        )}

        {checkoutStep === 'details' && (
          <form onSubmit={handleCompletePayment} className="p-6 flex-1 flex flex-col justify-between" id="checkout-details-form">
            <div className="space-y-5">
              <div className="border-b border-gray-150 pb-3">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="text-xs text-gray-400 hover:text-black underline uppercase tracking-wider font-light"
                  id="back-to-cart-btn"
                >
                  ← Back to Bag
                </button>
                <h3 className="text-xs uppercase tracking-[0.25em] text-black font-bold mt-3">
                  DELIVERY & BILLING COORDINATES
                </h3>
              </div>

              {/* Form Input fields */}
              <div>
                <label htmlFor="checkout-fullname-input" className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="checkout-fullname-input"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter recipient identity"
                  className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 tracking-wide outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label htmlFor="checkout-address-input" className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                  Shipping Address *
                </label>
                <input
                  type="text"
                  id="checkout-address-input"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Street, City, State, Country, Postal Code"
                  className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 tracking-wide outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label htmlFor="checkout-card-input" className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                  Mock Card Number * (Any simulated sequence)
                </label>
                <input
                  type="text"
                  id="checkout-card-input"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\s+/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                  maxLength={19}
                  placeholder="4111 2222 3333 4444"
                  className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 font-mono tracking-wider outline-none focus:border-black transition-colors"
                />
              </div>

              {/* Order pricing summary block in details step */}
              <div className="bg-stone-50 border border-stone-200/60 p-4 space-y-2 mt-4">
                <h4 className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">
                  Order Summary
                </h4>
                {cart.map((item) => (
                  <div key={item.id} className="text-[11.5px] text-gray-500 font-light flex justify-between font-mono">
                    <span className="truncate max-w-[200px]">{item.product.name} (x{item.quantity})</span>
                    <span>{symbol}{(getProductPrice(item.product) * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="border-t border-stone-205 pt-2 mt-1 flex justify-between text-xs font-semibold text-black font-mono">
                  <span>TOTAL DUE (INC. DEL)</span>
                  <span>{symbol}{totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Submission CTA */}
            <div className="pt-6">
              {checkoutError && (
                <p className="text-red-500 text-[11px] uppercase font-light tracking-wide mb-3 text-center">
                  {checkoutError}
                </p>
              )}
              <button
                type="submit"
                disabled={checkingOut}
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2"
                id="complete-checkout-btn"
              >
                {checkingOut ? (
                  <span className="animate-pulse">Authorizing Security Credentials...</span>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 text-white" />
                    <span>Complete Simulation Checkout</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {checkoutStep === 'success' && (
          <div className="p-8 text-center flex flex-col justify-center items-center h-full space-y-5 animate-[fadeIn_0.5s_ease-out] select-none">
            <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center mb-2">
              <ShoppingBag className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-sm uppercase tracking-[0.25em] text-emerald-600 font-bold">
              TRANSACTION SECURED
            </h3>
            
            <div className="border border-gray-150 p-4 bg-gray-50/50 font-mono text-[11px] text-left space-y-1.5 w-full">
              <p className="text-gray-400 text-[10px] uppercase tracking-widest border-b border-gray-150 pb-1.5 mb-2 font-sans font-bold">
                Simulation Receipt
              </p>
              <p className="text-gray-600"><span className="text-gray-400">ORDER NO:</span> PR-{Math.floor(100000 + Math.random() * 900000)}</p>
              <p className="text-gray-600"><span className="text-gray-400">DISPATCH RECIPIENT:</span> {fullName}</p>
              <p className="text-gray-600"><span className="text-gray-400">AMOUNT AUTHORIZED:</span> {symbol}{totalAmount.toLocaleString()}</p>
              <p className="text-gray-600"><span className="text-gray-400">ESTIMATED SHIPS:</span> NEXT WORKING HOUR</p>
            </div>

            <p className="text-xs text-gray-500 font-light leading-relaxed max-w-xs tracking-wide">
              No real funds have been exchanged, this is a fully functional designer prototype experience. Keep the Vanguard pass intact for further editions.
            </p>

            <button
              onClick={handleResetCheckout}
              className="w-full py-3 bg-black hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-[0.16em]"
              id="success-dismiss-btn"
            >
              Continue exploration
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
