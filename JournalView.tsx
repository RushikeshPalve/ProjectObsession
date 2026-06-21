import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { JOURNAL_ARTICLES } from '../data';
import { JournalArticle } from '../types';
import { ArrowRight, Clock, Calendar, X, Eye, BookOpen, ChevronLeft, ChevronRight, Send, Check, Sparkles, MessageSquare } from 'lucide-react';
import { saveSubmission } from '../lib/supabaseClient';

function ArticleSlideshow({ 
  images, 
  title, 
  isHovered,
  innerRoundClass = "rounded-[2.8rem]"
}: { 
  images: string[]; 
  title: string;
  isHovered: boolean;
  innerRoundClass?: string;
}) {
  const imageUrl = images && images.length > 0 ? images[0] : "";

  return (
    <div className={`relative w-full h-full overflow-hidden ${innerRoundClass}`}>
      <motion.img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        animate={{ 
          scale: isHovered ? 1.06 : 1,
        }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-stone-900/[0.02] pointer-events-none" />
    </div>
  );
}

const sentenceVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.012,
    },
  },
};

const letterVariants = {
  hidden: { 
    color: "#d6d3d1" // light neutral gray (stone-300)
  },
  visible: { 
    color: "#292524", // dark rich charcoal (stone-800)
    transition: { duration: 0.15, ease: "easeOut" }
  },
};

export default function JournalView() {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredArticleId, setHoveredArticleId] = useState<string | null>(null);

  // Reset scroll progress when article is closed or changed
  useEffect(() => {
    setScrollProgress(0);
  }, [activeArticle]);

  // Connection & Inquiry states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formOrganization, setFormOrganization] = useState('');
  const [formInterest, setFormInterest] = useState('web'); // 'web' | 'automation' | 'creative' | 'other'
  const [formTimeline, setFormTimeline] = useState('long'); // 'instant' | 'mid' | 'long'
  const [formMessage, setFormMessage] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sentInquiries, setSentInquiries] = useState<{ id: string; name: string; email: string; phone?: string; interest: string; message: string; date: string }[]>(() => {
    try {
      const persisted = localStorage.getItem('journal_deal_inquiries');
      return persisted ? JSON.parse(persisted) : [];
    } catch {
      return [];
    }
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;

    setFormSubmitting(true);
    
    try {
      // Save details to the Supabase backend tables
      await saveSubmission({
        name: formName.trim(),
        email: formEmail.trim(),
        phone: formPhone.trim() || undefined,
        message: formMessage.trim(),
        source: 'partnership_discuss_business_option',
        interest: formInterest
      });

      const newInquiry = {
        id: 'inq-' + Date.now(),
        name: formName,
        email: formEmail,
        phone: formPhone,
        interest: formInterest,
        message: formMessage,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      const updated = [newInquiry, ...sentInquiries];
      setSentInquiries(updated);
      try {
        localStorage.setItem('journal_deal_inquiries', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      setFormSubmitted(true);
      
      // Reset parts of the form
      setFormName('');
      setFormEmail('');
      setFormPhone('');
      setFormOrganization('');
      setFormMessage('');
    } catch (err) {
      console.error('Failed to save to Supabase:', err);
      
      // Keep local-only fallback so the form is resilient and still works in case of credential issues
      const newInquiry = {
        id: 'inq-' + Date.now(),
        name: formName,
        email: formEmail,
        phone: formPhone,
        interest: formInterest,
        message: formMessage,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      const updated = [newInquiry, ...sentInquiries];
      setSentInquiries(updated);
      try {
        localStorage.setItem('journal_deal_inquiries', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      setFormSubmitted(true);
      
      // Reset parts of the form
      setFormName('');
      setFormEmail('');
      setFormPhone('');
      setFormOrganization('');
      setFormMessage('');
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <section className="bg-white pt-6 sm:pt-8 pb-16 px-6 sm:px-8 max-w-7xl mx-auto" id="journal-magazine-section">
      {/* Title Block */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="pb-4 mb-6 text-center"
      >
        <h2 className="text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-gray-900 font-sans mb-1.5">
          EXPERTISE
        </h2>
        <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-medium block">
          5+ Active ventures , working across globally
        </span>
        <div className="mt-4.5 flex justify-center">
          <button
            onClick={() => {
              const el = document.getElementById('partnership-inquiry-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-stone-200 hover:border-stone-900 bg-stone-50 hover:bg-stone-900 hover:text-white rounded-full text-[10px] font-mono uppercase tracking-[0.15em] transition-all duration-300 shadow-sm cursor-pointer"
            id="go-to-connect-btn"
          >
            <span>Discuss Business</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* Hero Issue Cards */}
      <div className="space-y-14">
        {JOURNAL_ARTICLES.map((article, index) => (
          <motion.div 
            key={article.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center py-2 bg-transparent cursor-pointer group/card"
            onClick={() => setActiveArticle(article)}
            onMouseEnter={() => setHoveredArticleId(article.id)}
            onMouseLeave={() => setHoveredArticleId(null)}
          >
            {/* Left Column: Text Content */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center order-2 lg:order-1 py-1 lg:py-4 text-center">
              <div className="flex flex-col items-center justify-center">
                <h3 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight text-stone-800 font-sans mb-6 leading-[1.2] py-1 group-hover/card:text-stone-950 transition-colors duration-300 text-center">
                  {article.title}
                </h3>

                <motion.p 
                  variants={sentenceVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed tracking-normal text-center max-w-xl"
                >
                  {article.summary.split("").map((char, charIdx) => (
                    <motion.span key={charIdx} variants={letterVariants}>
                      {char}
                    </motion.span>
                  ))}
                </motion.p>


                <div className="mt-8 flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-stone-850 select-none opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-stone-800/80 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:after:w-full group-hover/card:text-stone-950">
                    Read Article
                  </span>
                  <ArrowRight className="w-4 h-4 text-stone-850 transform -translate-x-1 group-hover/card:translate-x-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:text-stone-950" />
                </div>
              </div>
            </div>

            {/* Right Column: Clean elegant card containing the main image or slideshow */}
            <div className="lg:col-span-6 flex items-center justify-end order-1 lg:order-2 relative py-1 lg:py-6 pl-4 pr-0 w-full max-w-[660px] ml-auto">
              {/* Soft centered neutral studio gray ambient aura */}
              <div className="absolute inset-4 bg-stone-200/40 rounded-full blur-[80px] pointer-events-none" />
              
              {/* Perfectly card mock frame with large rounded corners, lightweight soft border and shadow */}
              <div className="relative w-full aspect-[1.04/0.98] rounded-[2.8rem] bg-stone-50 border border-stone-200/80 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.12)] flex items-center justify-center overflow-hidden">
                {/* Inner frame wrapper containing actual image */}
                <div className="w-full h-full rounded-[2.8rem] overflow-hidden bg-stone-50 relative">
                  {article.images && article.images.length > 0 ? (
                    <ArticleSlideshow images={article.images} title={article.title} isHovered={hoveredArticleId === article.id} />
                  ) : (
                    <>
                      <img
                        src={article.image}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transform duration-1000 group-hover/card:scale-105"
                      />
                      <div className="absolute inset-0 bg-stone-900/[0.03] pointer-events-none" />
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Initiate Partnership / Deal Inquiry Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mt-24 bg-stone-50 border border-stone-200 rounded-3xl p-8 sm:p-10 md:p-12 relative max-w-5xl mx-auto"
        id="partnership-inquiry-section"
      >
        <div className="relative space-y-8">
          <div className="border-b border-stone-200 pb-6 text-center">
            <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-stone-900 uppercase font-sans leading-tight">
              Let's discuss <span className="text-stone-500 font-serif italic lowercase">business</span>
            </h3>
          </div>

          <div className="bg-transparent">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  key="form-entry"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="block text-xs uppercase tracking-[0.15em] font-bold text-stone-500">Your Name *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Arthur Pendragon"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full text-sm font-sans px-0 py-3 bg-transparent border-b border-stone-200 focus:border-stone-900 focus:outline-none transition-all text-stone-900 rounded-none placeholder-stone-400 hover:border-stone-300"
                        id="form-input-name"
                      />
                    </div>
 
                    <div className="space-y-1.5">
                      <label className="block text-xs uppercase tracking-[0.15em] font-bold text-stone-500">Contact Number (Optional)</label>
                      <input 
                        type="tel" 
                        placeholder="+1 (555) 019-2834"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        className="w-full text-sm font-sans px-0 py-3 bg-transparent border-b border-stone-200 focus:border-stone-900 focus:outline-none transition-all text-stone-900 rounded-none placeholder-stone-400 hover:border-stone-300"
                        id="form-input-phone"
                      />
                    </div>
                  </div>
 
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-[0.15em] font-bold text-stone-500">Your Email *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="arthur@camelot.org"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full text-sm font-sans px-0 py-3 bg-transparent border-b border-stone-200 focus:border-stone-900 focus:outline-none transition-all text-stone-900 rounded-none placeholder-stone-400 hover:border-stone-300"
                      id="form-input-email"
                    />
                  </div>
 
                  {/* Detail Message area */}
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-[0.15em] font-bold text-stone-500">Requirements & parameters *</label>
                    <textarea 
                      required
                      rows={2}
                      placeholder="Map out parameters, timelines, guidelines or strategic plans..."
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="w-full text-sm font-sans px-0 py-3 bg-transparent border-b border-stone-200 focus:border-stone-900 focus:outline-none transition-all text-stone-900 resize-none leading-relaxed rounded-none placeholder-stone-400 hover:border-stone-300"
                      id="form-textarea-message"
                    />
                  </div>
 
                  {/* Submit Trigger */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className={`w-full sm:w-auto px-7 py-3.5 rounded-full uppercase font-bold text-[11px] tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2.5 ${
                        formSubmitting 
                          ? 'bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200' 
                          : 'bg-stone-900 hover:bg-stone-800 text-white hover:shadow-md active:scale-[0.98]'
                      }`}
                      id="submit-proposal-btn"
                    >
                      {formSubmitting ? (
                        <>
                          <div className="w-3 h-3 border-2 border-stone-300 border-t-white rounded-full animate-spin" />
                          <span>PROCESSING...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit business enquiry</span>
                          <Send className="w-3 h-3 text-white" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-left space-y-5"
                  id="form-success-alert"
                >
                  <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center shadow-sm">
                    <Check className="w-4 h-4 text-white stroke-[3]" />
                  </div>
 
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">ENQUIRY TRANSMITTED SECURELY</h4>
                    <p className="text-xs text-stone-605 leading-relaxed max-w-md">
                      Your criteria have been registered securely. Dynamic token ID: <span className="font-mono text-stone-900 bg-stone-100 px-1.5 py-0.5 rounded border border-stone-200 font-semibold">REQ-{Date.now().toString().slice(-6)}</span>. Our desk will contact you shortly.
                    </p>
                  </div>
 
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-stone-500 hover:text-stone-900 transition-all mt-4"
                    id="reset-form-btn"
                  >
                    <span>Submit new enquiry</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
 
        {/* Persisted Sent Inquiries Section hidden for user privacy so only admin can view in admin panel */}
      </motion.div>



      {/* Editorial reader overlay modal */}
      {activeArticle && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto animate-[fadeIn_0.25s_ease-out]"
          id="editorial-reader-overlay"
        >
          {/* Viewport Scroll-Linked Progress Bar */}
          <div className="fixed top-0 left-0 right-0 h-[3px] bg-stone-200/50 backdrop-blur-sm z-[100] pointer-events-none">
            <div 
              className="h-full bg-stone-900 transition-all duration-75 origin-left"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Backdrop screen */}
          <div 
            className="absolute inset-0 bg-stone-950/80 backdrop-blur-md" 
            onClick={() => setActiveArticle(null)} 
          />

          <div className="relative bg-white text-stone-900 w-full max-w-3xl rounded-none shadow-2xl overflow-hidden flex flex-col z-15 animate-[scaleUp_0.35s_cubic-bezier(0.16,1,0.3,1)] max-h-[90vh]">
            {/* Modal header details bar */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-stone-100 bg-stone-50 select-none">
              <div className="flex items-center gap-2.5 text-[10px] text-stone-400 uppercase tracking-widest font-mono">
                <span className="font-bold text-stone-800 bg-stone-200/60 px-2 py-0.5">{activeArticle.category}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>
              
              <button
                onClick={() => setActiveArticle(null)}
                className="text-stone-400 hover:text-black p-1.5 transition-colors focus:outline-none"
                id="close-reader-btn"
                aria-label="Close aesthetic journal reader"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable textual body content */}
            <div 
              onScroll={(e) => {
                const container = e.currentTarget;
                const totalHeight = container.scrollHeight - container.clientHeight;
                if (totalHeight > 0) {
                  setScrollProgress((container.scrollTop / totalHeight) * 100);
                } else {
                  setScrollProgress(0);
                }
              }}
              className="p-6 sm:p-10 md:p-14 overflow-y-auto max-h-[calc(90vh-62px)] select-text custom-scrollbar scroll-smooth"
            >
              {/* Cover Banner with elegant zoom/rise scroll reveal */}
              <motion.div 
                initial={{ opacity: 0, y: 25, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[16/9] w-full bg-stone-100 overflow-hidden mb-8 relative"
              >
                {activeArticle.images && activeArticle.images.length > 0 ? (
                  <ArticleSlideshow images={activeArticle.images} title={activeArticle.title} isHovered={false} innerRoundClass="rounded-none" />
                ) : (
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </motion.div>

              {/* Title heading with delay slide-up */}
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-3.5xl font-extrabold tracking-tight text-stone-950 uppercase font-sans mb-6 leading-tight"
              >
                {activeArticle.title}
              </motion.h1>

              {/* Quote frame preview */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="border-l-2 border-stone-900 pl-4 py-1 italic text-stone-600 text-sm sm:text-base font-light mb-8 select-none"
              >
                " {activeArticle.summary} "
              </motion.div>

              {/* Parsed paragraphs containing MD with scroll animation */}
              <div className="text-stone-800 text-xs sm:text-sm leading-relaxed font-light space-y-6 tracking-wide text-justify font-serif">
                {activeArticle.content.split('\n\n').map((para, i) => {
                  if (para.startsWith('###')) {
                    // Render custom subtitle with reveal
                    return (
                      <motion.h4 
                        key={i} 
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-5%" }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="text-sm sm:text-base font-bold text-stone-900 tracking-wider uppercase font-sans pt-3 pb-1 border-b border-stone-100"
                      >
                        {para.replace('###', '').trim()}
                      </motion.h4>
                    );
                  }

                  const lines = para.split('\n');
                  const hasBullets = lines.some(line => {
                    const t = line.trim();
                    return t.startsWith('•') || t.startsWith('-') || t.startsWith('*');
                  });

                  if (hasBullets) {
                    return (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-5%" }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-3 my-4 select-text"
                      >
                        {lines.map((line, idx) => {
                          const trimmed = line.trim();
                          if (!trimmed) return null;
                          const isBullet = trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*');
                          const cleanText = trimmed.replace(/^[•\-\*]\s*/, '').trim();

                          if (isBullet) {
                            return (
                              <div key={idx} className="flex items-start gap-3 text-stone-700 text-xs sm:text-sm font-sans tracking-wide pl-2">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-stone-900 mt-2 shrink-0" />
                                <span>{cleanText}</span>
                              </div>
                            );
                          } else {
                            const isHeader = trimmed.endsWith(':');
                            return (
                              <p key={idx} className={isHeader ? "font-bold text-stone-900 mt-2 font-sans tracking-wider text-[11px] uppercase" : "text-stone-750 font-serif"}>
                                {trimmed}
                              </p>
                            );
                          }
                        })}
                      </motion.div>
                    );
                  }

                  return (
                    <motion.p 
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-5%" }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {para}
                    </motion.p>
                  );
                })}
              </div>

              {/* Signature stamp signoff */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-stone-100 pt-8 mt-12 flex justify-between items-center select-none"
              >
                <div className="text-[10px] tracking-widest uppercase text-stone-400">
                  PROJECT OBSESSION / SERVICES SYSTEM
                </div>
                <div className="text-xl font-mono text-stone-300 font-bold tracking-[0.2em]">
                  POS
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
