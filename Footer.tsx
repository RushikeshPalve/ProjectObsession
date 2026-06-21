import { Currency } from '../types';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
}

export default function Footer({ setActiveTab, currency, setCurrency }: FooterProps) {
  const years = new Date().getFullYear();

  return (
    <footer className="bg-white text-black pt-2 pb-14 select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
        
        {/* Top Segment: Primary Action Columns with Elegant Alignments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          
          {/* Column 1: Policies (Aligned Left) */}
          <div className="text-left flex flex-col items-start order-3 md:order-1">
            <h3 className="font-semibold text-lg mb-4 text-gray-900 tracking-wide">Policies</h3>
            <ul className="space-y-3 text-[15px] text-gray-500 font-light flex flex-col items-start">
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-black hover:underline transition-colors focus:outline-none text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-black hover:underline transition-colors focus:outline-none text-left"
                >
                  Cancellation Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-black hover:underline transition-colors focus:outline-none text-left"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
 
          {/* Column 2: Help (Aligned Center on desktop) */}
          <div className="text-left md:text-center flex flex-col md:items-center items-start order-1 md:order-2">
            <h3 className="font-semibold text-lg mb-4 text-gray-900 tracking-wide">Help</h3>
            <ul className="space-y-3 text-[15px] text-gray-500 font-light flex flex-col md:items-center items-start">
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-black hover:underline transition-colors focus:outline-none"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-black hover:underline transition-colors focus:outline-none"
                >
                  Contact
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-black hover:underline transition-colors focus:outline-none"
                >
                  Questions
                </button>
              </li>
            </ul>
          </div>
 
          {/* Column 3: Socials (Placed on the right, but left-aligned internally) */}
          <div className="text-left flex flex-col md:items-end items-start animate-fade-in order-2 md:order-3">
            <div className="flex flex-col items-start">
              <h3 className="font-semibold text-lg mb-4 text-gray-900 tracking-wide">Socials</h3>
              <ul className="space-y-3 text-[15px] text-gray-500 font-light flex flex-col items-start">
              <li>
                <a 
                  href="https://discord.gg/twqFPFmvnK" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 hover:text-black hover:underline transition-colors justify-start"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.03c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.03A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
                  </svg>
                  <span>Discord</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.youtube.com/channel/UCRWp3MSI9gfFWoBfy8cvZpQ" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 hover:text-black hover:underline transition-colors justify-start"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>Youtube</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/therushikeshpalve?igsh=MWJtNWF5OTR2a3ltaw==" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 hover:text-black hover:underline transition-colors justify-start"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
            </div>
          </div>
 
        </div>

        {/* Dynamic, Slate-Clean Bottom Copyright Segment - Centered */}
        <div className="border-t border-gray-100 pt-8 flex flex-col items-center justify-center text-center gap-4 text-xs text-gray-400 font-light w-full">
          <p className="inline-flex items-center justify-center flex-wrap gap-0">
            <span>© {years} Project Obsession. All rights reserved under Rushikesh Palve</span>
            <button 
              onClick={() => setActiveTab('admin')} 
              className="text-gray-400 hover:text-gray-600 transition-colors cursor-default select-none focus:outline-none inline font-bold"
              id="footer-admin-link"
              title=""
            >
              .
            </button>
          </p>
        </div>

      </div>
    </footer>
  );
}
