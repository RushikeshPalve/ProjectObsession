import { useState, FormEvent, useEffect, useRef, MouseEvent } from 'react';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { saveSubmission } from '../lib/supabaseClient';

interface HeroProps {
  onJoinSuccess: (email: string) => void;
  isSubscribed: boolean;
  subscribedEmail: string;
}

export default function Hero({ onJoinSuccess, isSubscribed, subscribedEmail }: HeroProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [recordMode, setRecordMode] = useState(false);
  const [showExitHint, setShowExitHint] = useState(true);

  // References for the background container
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Monitor idle mouse state in record mode (to auto-hide cursor & hints for perfect recordings)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRecordMode(false);
      }
      
      // Hidden trigger/toggle: Press 'r' or 'v' (when not in an input field) to toggle recording mode
      const activeEl = document.activeElement;
      const isTyping = activeEl && (
        activeEl.tagName === 'INPUT' || 
        activeEl.tagName === 'TEXTAREA' || 
        activeEl.getAttribute('contenteditable') === 'true'
      );
      if (!isTyping && (e.key.toLowerCase() === 'r' || e.key.toLowerCase() === 'v')) {
        setRecordMode(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    let timeoutId: number;
    const activityHandler = () => {
      setShowExitHint(true);
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setShowExitHint(false);
      }, 2500);
    };

    if (recordMode) {
      window.addEventListener('mousemove', activityHandler);
      activityHandler();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', activityHandler);
      clearTimeout(timeoutId);
    };
  }, [recordMode]);



  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please provide your email');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please provide a valid email format');
      return;
    }

    setLoading(true);
    try {
      await saveSubmission({
        name: 'Subscriber',
        email: email.trim(),
        message: 'Subscribed to access / gain content',
        source: 'hero_subscription'
      });
    } catch (err) {
      console.error('Failed to submit subscription to Supabase:', err);
    } finally {
      onJoinSuccess(email);
      setLoading(false);
      setEmail('');
      window.location.href = 'https://discord.gg/twqFPFmvnK';
    }
  };

  return (
    <section 
      ref={containerRef}
      onClick={() => {
        if (recordMode) {
          setRecordMode(false);
        }
      }}
      className={`${
        recordMode 
          ? 'fixed inset-0 w-screen h-screen z-[99999] bg-black flex items-center justify-center p-0 m-0 select-none overflow-hidden transition-all duration-700' 
          : 'bg-black text-white py-24 px-6 md:py-32 relative overflow-hidden transition-all duration-500'
      } ${recordMode && !showExitHint ? 'cursor-none' : 'cursor-default'}`}
    >


      {/* Semi-transparent recording UI overlay hints (fades away automatically) */}
      {recordMode && (
        <div 
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none text-center select-none transition-opacity duration-1000 ${
            showExitHint ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="bg-black/80 border border-white/10 rounded-full px-5 py-2 flex items-center gap-3 backdrop-blur-md">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.15em] text-gray-400 uppercase">
              Live Video Capture — Press <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white text-[9px]">ESC</kbd> or click to exit
            </span>
          </div>
        </div>
      )}
      
      {/* Container holding the brand identity layout */}
      <div className={`w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative z-10 ${
        recordMode ? 'h-full flex-grow' : ''
      }`}>
        
        {/* Elegant Brand Heading - styled like TRUTH COLLECTION but with the text PROJECT OBSESSION */}
        <h2 className="text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-white font-sans select-none mb-10 mt-2">
          PROJECT OBSESSION
        </h2>

        {/* Central Icon: Majestic Original Sparkle Design with Glowing Halo Aura */}
        <div 
          onDoubleClick={(e) => {
            e.stopPropagation();
            setRecordMode(p => !p);
          }}
          className={`relative select-none cursor-pointer group transition-all duration-500 ${
            recordMode ? 'my-0 scale-110 sm:scale-125' : 'my-6 sm:my-8'
          }`} 
          title="Double-click to toggle studio record view"
        >
          {/* Subtle light aura ring */}
          <div className="absolute inset-0 bg-white/5 filter blur-3xl rounded-full scale-110 opacity-30 group-hover:scale-125 group-hover:opacity-55 transition-all duration-700" />
          
          <svg 
            width="220" 
            height="220" 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-1000 ease-out group-hover:scale-105"
            id="sparkle-logo-svg"
          >
            {/* 8-pointed elegant star composed of 8 needle diamond rays radiating from center (100, 100) */}
            <g transform="translate(100, 100)">
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = i * 45;
                return (
                  <path
                    key={`star-ray-${i}`}
                    d="M 0 0 Q -3.5 -35 0 -80 Q 3.5 -35 0 0 Z"
                    fill="#ffffff"
                    transform={`rotate(${angle})`}
                  />
                );
              })}
            </g>
          </svg>
        </div>

        {/* Dynamic Message Text */}
        <div className={`transition-all duration-300 ${recordMode ? 'mt-8 mb-0' : 'mt-10 mb-8'}`}>
          <h3 className="text-base sm:text-lg font-medium tracking-[0.25em] text-[#f8fafc] max-w-2xl mx-auto uppercase leading-relaxed select-none">
            Greatness demands obsession
          </h3>
        </div>

        {/* Gain Access Action Frame - Hidden completely in recordMode for absolute layout hygiene */}
        {!recordMode && (
          <div className="w-full max-w-sm mx-auto mt-2">
            {!isSubscribed ? (
              <div className="flex flex-col items-center">
                <span className="text-[10px] sm:text-[11px] tracking-[0.25em] font-light text-gray-400 uppercase mb-4 block">
                  Gain Access
                </span>
                
                <form 
                  onSubmit={handleSubmit} 
                  className="w-full relative border border-white/20 hover:border-white/40 focus-within:border-white/90 bg-transparent transition-all duration-300"
                  id="hero-subscribe-form"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Email"
                    className="w-full py-3.5 pl-5 pr-12 text-sm text-white placeholder-gray-500 bg-transparent outline-none border-none tracking-wider"
                    disabled={loading}
                    id="hero-email-input"
                  />
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-0 top-1/2 -translate-y-1/2 h-full px-5 text-gray-400 hover:text-white transition-colors focus:outline-none flex items-center justify-center disabled:opacity-40"
                    id="hero-submit-btn"
                    aria-label="Submit subscriber email"
                  >
                    <ArrowRight className={`w-4 h-4 transform ${loading ? 'translate-x-1 animate-ping' : 'hover:translate-x-0.5 transition-transform'}`} />
                  </button>
                </form>

                {error && (
                  <p className="text-red-400 text-xs mt-2.5 tracking-wider uppercase font-light">
                    {error}
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 p-5 px-6 animate-[fadeIn_0.5s_ease-out] text-center max-w-sm mx-auto">
                <div className="flex justify-center mb-3">
                  <CheckCircle className="w-6 h-6 text-emerald-400 stroke-[1.5]" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-emerald-400 mb-1">
                  Access Granted
                </p>
                <p className="text-xs text-gray-300 tracking-wide font-light max-w-xs mx-auto mb-1">
                  Credential synced: <span className="font-mono text-white select-all">{subscribedEmail}</span>
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
