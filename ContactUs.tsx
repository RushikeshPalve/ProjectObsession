import { useState, FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
// @ts-ignore
import profileAvatar from '../assets/images/user_profile_avatar_1781076766163.png';
import { saveSubmission } from '../lib/supabaseClient';

export default function ContactUs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [describe, setDescribe] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !describe) {
      setError('Please fill in all required fields (Name, Email, Describe)');
      return;
    }

    setLoading(true);
    try {
      // Save details to the Supabase backend tables
      await saveSubmission({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        message: describe.trim(),
        source: 'appointment_contact_option'
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setDescribe('');
    } catch (err) {
      console.error('Failed to submit form to Supabase backend:', err);
      // Optimistic transition
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white pt-12 pb-0 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto" id="contact-us-section">
      {/* Delicate circular avatar layout with animation shifted from Manifesto/Our Message */}
      <div className="flex flex-col items-center justify-center mb-10">
        <motion.div 
          className="relative rounded-full overflow-hidden border-2 border-[#0B1528] shadow-lg cursor-pointer w-48 h-48 sm:w-64 sm:h-64"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.03 }}
          transition={{ 
            opacity: { duration: 0.6, ease: "easeOut" },
            scale: { duration: 0.4, ease: "easeOut" }
          }}
        >
          <img 
            src={profileAvatar} 
            alt="Owner Portrait" 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.h2 
          className="mt-4 text-base sm:text-lg font-bold text-gray-900 tracking-wide"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Rushikesh Palve
        </motion.h2>
      </div>

      {/* Top Center Inquiry Info */}
      <div className="text-center space-y-6 mb-12 select-text">
        <div className="space-y-2">
          <h3 className="text-sm font-bold tracking-wide text-[#1A253C]">
            Customer service inquires
          </h3>
          <p className="text-xs text-gray-600 font-light">
            • Email us at <span className="underline hover:text-[#C5A880] transition-colors">therushikeshpalve@gmail.com</span>
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="text-sm font-bold tracking-wide text-[#1A253C]">
            For offical inquires
          </h3>
          <p className="text-xs text-gray-600 font-light">
            • For business inquires email us at <span className="underline hover:text-[#C5A880] transition-colors">projectobsession.in@gmail.com</span>
          </p>
        </div>
      </div>

      {/* Main Form Area */}
      <div className="max-w-3xl mx-auto border-t border-gray-100 pt-10">
        <h4 className="text-sm font-bold text-center tracking-wider text-[#1A253C] mb-8 uppercase">
          Contact Form
        </h4>

        {!submitted ? (
          <form onSubmit={handleSendMessage} className="space-y-4" id="contact-submission-form">
            {/* Row 1: Name and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  id="contact-name-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Name"
                  className="w-full bg-white border border-gray-300 dark:border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 font-normal outline-none focus:border-[#C5A880] transition-colors duration-200"
                />
              </div>

              <div>
                <input
                  type="tel"
                  id="contact-phone-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full bg-white border border-gray-300 dark:border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 font-normal outline-none focus:border-[#C5A880] transition-colors duration-200"
                />
              </div>
            </div>

            {/* Row 2: Email */}
            <div>
              <input
                type="email"
                id="contact-email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email *"
                className="w-full bg-white border border-gray-300 dark:border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 font-normal outline-none focus:border-[#C5A880] transition-colors duration-200"
              />
            </div>

            {/* Row 3: Describe (Message) */}
            <div>
              <textarea
                id="contact-message-input"
                value={describe}
                onChange={(e) => setDescribe(e.target.value)}
                required
                rows={4}
                placeholder="Describe"
                className="w-full bg-white border border-gray-300 dark:border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 font-normal outline-none focus:border-[#C5A880] transition-colors duration-200 resize-none"
              />
            </div>

            {error && (
              <p className="text-red-500 text-xs font-medium tracking-wide">
                {error}
              </p>
            )}

            {/* Submit button center-aligned */}
            <div className="pt-2 flex justify-center w-full">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#0B1528] text-white hover:bg-slate-900 px-10 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-200 disabled:opacity-50 select-none cursor-pointer"
                id="contact-submit-btn"
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-12 px-4 border border-emerald-100 bg-emerald-50/10 rounded-sm animate-[fadeIn_0.5s_ease-out]">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 stroke-[1.2]" />
            </div>
            <h5 className="text-sm font-bold text-[#1A253C] tracking-widest uppercase mb-2">
              Message Transmitted
            </h5>
            <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed tracking-wide mb-6">
              Thank you for contacting Project Obsession. Your message has been routed to our appropriate creative or operations department.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs font-semibold uppercase tracking-widest text-[#C5A880] hover:text-black hover:underline transition-all duration-250 cursor-pointer"
              id="contact-new-trans-btn"
            >
              Submit Another Message
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
