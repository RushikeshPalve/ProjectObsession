import { useState, useEffect } from 'react';
import { Product, Currency } from './types';

// Importing Custom Modular Components
import Header from './components/Header';
import Hero from './components/Hero';
import ProductDetailsModal from './components/ProductDetailsModal';
import JournalView from './components/JournalView';
import OurMessage from './components/OurMessage';
import ContactUs from './components/ContactUs';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import ProfileModal from './components/ProfileModal';
import Footer from './components/Footer';
import AdminConsole from './components/AdminConsole';

// Local storage helpers
const STORAGE_PREFIX = 'project-risk-';

interface CartItem {
  id: string; // prodId-size
  product: Product;
  size: string;
  quantity: number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('truth-collection');
  const [currency, setCurrency] = useState<Currency>('INR');
  
  // Cart state initialization
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}cart`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Access State (Subscriber gate logic) - Not persisted to local storage so page refresh resets to normal
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [subscribedEmail, setSubscribedEmail] = useState<string>('');

  // UI Control Panel overlays
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync state changes to storage
  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}cart`, JSON.stringify(cart));
  }, [cart]);

  // Support handlers
  const handleJoinSuccess = (email: string) => {
    setIsSubscribed(true);
    setSubscribedEmail(email);
  };

  const handleAddProductToCart = (product: Product, size: string) => {
    const itemId = `${product.id}-${size}`;
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === itemId);
      if (existing) {
        return prevCart.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { id: itemId, product, size, quantity: 1 }];
    });
  };

  const handleUpdateQty = (itemId: string, diff: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + diff;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col justify-between selection:bg-black selection:text-white antialiased">
      <div>
        {/* Global sticky brand header */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currency={currency}
          setCurrency={setCurrency}
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />

        {/* Active Tab view routing rendering */}
        {activeTab === 'truth-collection' && (
          <main className="animate-[fadeIn_0.5s_ease-out] bg-black">
            {/* Dark premium pre-launch & subscription focus hero */}
            <Hero
              onJoinSuccess={handleJoinSuccess}
              isSubscribed={isSubscribed}
              subscribedEmail={subscribedEmail}
            />
          </main>
        )}

        {activeTab === 'journal' && (
          <main className="animate-[fadeIn_0.5s_ease-out]">
            <JournalView />
          </main>
        )}

        {activeTab === 'our-message' && (
          <main className="animate-[fadeIn_0.5s_ease-out]">
            <OurMessage />
          </main>
        )}

        {activeTab === 'contact' && (
          <main className="animate-[fadeIn_0.5s_ease-out]">
            <ContactUs />
          </main>
        )}

        {activeTab === 'admin' && (
          <main className="animate-[fadeIn_0.5s_ease-out]">
            <AdminConsole />
          </main>
        )}
      </div>

      {/* Persistent global footer */}
      <Footer
        setActiveTab={setActiveTab}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* Overlays, Drawers & Lightbox Modals section */}
      
      {/* Product Details overlay light-box */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        currency={currency}
        onAddToBag={(product, size) => handleAddProductToCart(product, size)}
      />

      {/* Dynamic right Shopping Bag Drawer panel */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        currency={currency}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Interactive global fullscreen Search index bar */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        currency={currency}
        onProductClick={(p) => setSelectedProduct(p)}
        onJournalTabClick={() => setActiveTab('journal')}
      />

      {/* Customer profile modal box */}
      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        isSubscribed={isSubscribed}
        subscribedEmail={subscribedEmail}
        onJoinSuccess={handleJoinSuccess}
      />
    </div>
  );
}
