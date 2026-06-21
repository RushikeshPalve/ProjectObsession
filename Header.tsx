import { Search, Globe } from 'lucide-react';
import { Currency } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  cartCount,
  onOpenCart,
  onOpenSearch,
}: HeaderProps) {
  const navTabs = [
    { id: 'truth-collection', label: 'POV' },
    { id: 'journal', label: 'Ventures' },
    { id: 'our-message', label: 'Blog' },
    { id: 'contact', label: 'Connect' },
  ];

  return (
    <header className="bg-white sticky top-0 z-40 border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Main Header Bar */}
        <div className="flex items-center justify-between h-20">
          
          {/* Left Area: Search Button */}
          <div className="flex-1 flex justify-start">
            <button
              onClick={onOpenSearch}
              className="flex items-center group text-gray-500 hover:text-black transition-colors focus:outline-none p-2 -ml-2"
              id="header-search-btn"
              title="Search"
            >
              <Search className="w-5 h-5 stroke-[1.5] group-hover:scale-105 transition-transform" />
              <span className="hidden md:inline-block text-[11px] uppercase tracking-[0.15em] font-light text-gray-400 group-hover:text-black max-w-0 opacity-0 group-hover:max-w-20 group-hover:opacity-100 group-hover:ml-2.5 overflow-hidden transition-all duration-300 ease-out whitespace-nowrap">
                Search
              </span>
            </button>
          </div>

          {/* Center Area: Navigation (replacing PROJECT OBSESSION brand name) */}
          <div className="flex-none text-center">
            <nav className="flex items-center gap-5 sm:gap-7 md:gap-9 overflow-x-auto no-scrollbar scroll-smooth">
              {navTabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    id={`nav-link-${tab.id}`}
                    className={`text-[11.5px] sm:text-xs tracking-[0.16em] uppercase transition-all duration-300 relative py-1 focus:outline-none whitespace-nowrap group ${
                      active ? 'text-black font-bold' : 'text-stone-700 hover:text-black font-medium'
                    }`}
                  >
                    {tab.label}
                    <span className={`absolute bottom-0 left-0 right-0 h-[2px] bg-black transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`} />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Area: Controls */}
          <div className="flex-1 flex items-center justify-end gap-3 sm:gap-5">
            {/* Currency Selector */}
            <div className="relative group/curr">
              <button
                className="flex items-center gap-1 text-[11px] font-medium tracking-wider text-gray-700 hover:text-black uppercase focus:outline-none py-2 px-1"
                id="currency-selector-btn"
              >
                <Globe className="w-3.5 h-3.5 text-gray-400 group-hover/curr:text-black transition-colors" />
                <span>
                  <span className="hidden sm:inline">
                    {currency === 'INR' ? 'INR ₹' : currency === 'USD' ? 'USD $' : 'EUR €'}
                  </span>
                  <span className="sm:hidden inline">
                    {currency === 'INR' ? '₹' : currency === 'USD' ? '$' : '€'}
                  </span>
                </span>
              </button>
              
              {/* Currency Dropdown menu */}
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 shadow-xl rounded-none py-1.5 min-w-[150px] opacity-0 translate-y-1 invisible group-hover/curr:opacity-100 group-hover/curr:translate-y-0 group-hover/curr:visible transition-all duration-200 z-50">
                {(['INR', 'USD', 'EUR'] as Currency[]).map((cur) => (
                  <button
                    key={cur}
                    onClick={() => setCurrency(cur)}
                    className={`block w-full text-left px-4 py-2 text-[11.5px] uppercase tracking-wider transition-colors hover:bg-gray-50 ${
                      currency === cur ? 'font-semibold text-black' : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    {cur === 'INR' ? 'INR (₹)' : cur === 'USD' ? 'USD ($)' : 'EUR (€)'}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
