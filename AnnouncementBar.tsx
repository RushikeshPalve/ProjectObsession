import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ANNOUNCEMENTS = [
  { text: 'NO DESIRE TO FIT IN', linkText: 'READ VOL. IV' },
  { text: 'COMPLIMENTARY SHIPPING GLOBALLY ON ORDERS OVER ₹15,000', linkText: 'DETAILS' },
  { text: 'TRUTH COLLECTION PRE-RELEASE FOR ACCESS MEMBERS', linkText: 'ENTER CODE' },
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  return (
    <div className="bg-white border-b border-gray-100 py-2.5 px-4 text-xs font-light text-gray-900 tracking-wider">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button 
          onClick={handlePrev}
          className="text-gray-400 hover:text-black transition-colors focus:outline-none p-1"
          aria-label="Previous announcement"
          id="prev-announcement-btn"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center justify-center gap-1.5 overflow-hidden">
          <span className="uppercase tracking-[0.2em] font-medium transition-all duration-500 transform">
            {ANNOUNCEMENTS[index].text}
          </span>
          <span className="underline cursor-pointer hover:text-gray-600 font-light ml-1">
            →
          </span>
        </div>

        <button 
          onClick={handleNext}
          className="text-gray-400 hover:text-black transition-colors focus:outline-none p-1"
          aria-label="Next announcement"
          id="next-announcement-btn"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
