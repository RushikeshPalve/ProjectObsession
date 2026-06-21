import { useState, FormEvent } from 'react';
import { X, Shield, Lock, CheckCircle2, Ticket, Package } from 'lucide-react';
import { saveSubmission } from '../lib/supabaseClient';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSubscribed: boolean;
  subscribedEmail: string;
  onJoinSuccess: (email: string) => void;
}

const MOCK_ORDERS = [
  {
    id: "OBS-9042",
    date: "Oct 12, 2025",
    status: "Delivered",
    items: "Project Obsession Vol. IV, Decal Set",
    total: "$45.00"
  },
  {
    id: "OBS-8119",
    date: "Jun 04, 2025",
    status: "Completed",
    items: "System Genesis Blueprint Archive",
    total: "$120.00"
  },
  {
    id: "OBS-7023",
    date: "Feb 18, 2025",
    status: "Delivered",
    items: "Standard Monolith Steel Frame",
    total: "$95.00"
  }
];

export default function ProfileModal({
  isOpen,
  onClose,
  isSubscribed,
  subscribedEmail,
  onJoinSuccess,
}: ProfileModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !name) {
      setError('Please populate both query fields.');
      return;
    }

    setSuccess(true);
    try {
      await saveSubmission({
        name: name.trim(),
        email: email.trim(),
        message: 'Registered profile / access key request',
        source: 'profile_modal_registration'
      });
    } catch (err) {
      console.error('Failed to submit registration to Supabase:', err);
    } finally {
      onJoinSuccess(email);
      setSuccess(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-[fadeIn_0.22s_ease-out]"
      id="profile-modal-overlay"
    >
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs" 
        onClick={onClose} 
      />

      <div className="relative bg-white text-gray-900 w-full max-w-md p-6 sm:p-8 rounded-none shadow-2xl z-10 animate-[scaleUp_0.3s_cubic-bezier(0.16,1,0.3,1)]">
        
        {/* Header close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-black p-1 transition-colors focus:outline-none"
          id="close-profile-btn"
          aria-label="Close profile modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubscribed ? (
          /* Logged In Premium membership interface */
          <div className="text-center space-y-5 py-2 animate-[fadeIn_0.4s_ease-out] select-none">
            <div className="w-12 h-12 bg-[#020e23] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <Shield className="w-5 h-5 stroke-[1.3]" />
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-bold mb-1">
                ACCESS SYSTEM STATUS:
              </p>
              <span className="inline-block px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 text-[9px] tracking-widest uppercase font-mono font-bold rounded-full">
                VANGUARD RANK ACTIVE
              </span>
            </div>

            <div className="border-y border-gray-100 py-3 space-y-1">
              <p className="text-[11px] text-gray-500 font-light">
                Registered identity: <br />
                <span className="font-mono text-black font-semibold text-xs select-all">{subscribedEmail}</span>
              </p>
              <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                As a Vanguard client, you are synchronized for immediate notification of Vol. IV product releases.
              </p>
            </div>

            {/* Special gift reward */}
            <div className="bg-stone-50 border border-stone-200 p-3 flex items-center gap-3 select-all">
              <Ticket className="w-4.5 h-4.5 text-[#020e23] stroke-[1.5] flex-none" />
              <div className="text-left">
                <span className="block text-[8px] text-gray-400 uppercase tracking-widest font-bold">DISCOUNT CREDENTIAL CODE</span>
                <span className="text-xs font-mono font-bold text-black uppercase tracking-wider block">OBSESSION_VANGUARD</span>
                <span className="block text-[9px] text-stone-650 font-light mt-0.5">15% discount successfully ready for checkout.</span>
              </div>
            </div>

            {/* Order History Section */}
            <div className="text-left pt-4 border-t border-gray-100">
              <div className="flex items-center gap-1.5 mb-3 text-stone-500">
                <Package className="w-3.5 h-3.5 stroke-[1.5]" />
                <h4 className="text-[9px] uppercase tracking-[0.25em] text-stone-500 font-bold">
                  Order History & Activity
                </h4>
              </div>
              
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {MOCK_ORDERS.map((order) => (
                  <div 
                    key={order.id} 
                    className="p-3 bg-stone-50/50 border border-stone-200/60 rounded-none hover:bg-stone-50 hover:border-stone-300 transition-all duration-200"
                    id={`mock-order-item-${order.id}`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono text-[9px] font-bold text-stone-900 uppercase tracking-wider">{order.id}</span>
                      <span className={`inline-flex items-center gap-1.5 text-[8px] uppercase tracking-wider font-semibold ${
                        order.status === 'Delivered' || order.status === 'Completed' ? 'text-emerald-600' : 'text-stone-500'
                      }`}>
                        <span className={`w-1 h-1 rounded-full ${
                          order.status === 'Delivered' || order.status === 'Completed' ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'
                        }`} />
                        {order.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-start text-[11px] text-stone-605 leading-normal font-light">
                      <span className="line-clamp-1 pr-3 text-stone-650">{order.items}</span>
                      <span className="font-mono font-semibold text-stone-900 flex-none">{order.total}</span>
                    </div>
                    <div className="text-[9px] text-stone-400 font-light mt-1 font-mono flex justify-between items-center">
                      <span>Purchased {order.date}</span>
                      <span className="text-[8px] text-stone-400 hover:text-stone-900 transition-colors cursor-pointer uppercase tracking-widest font-bold">Receipt &rarr;</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-light pt-2">
              Secured from cloud terminal
            </p>
          </div>
        ) : (
          /* Login/Register Form */
          <div className="py-2.5">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-gray-50 border border-gray-150 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400">
                <Lock className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="text-xs uppercase tracking-[0.25em] text-black font-bold">
                ESTABLISH UNIQUE IDENTITY
              </h3>
              <p className="text-[11px] text-gray-400 font-light mt-1.5 leading-relaxed">
                Connect your account to access pre-sales, track orders, and join the Project Obsession Squadron.
              </p>
            </div>

            {success ? (
              <div className="text-center py-8 animate-[fadeIn_0.4s_ease-out]">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
                <p className="text-xs uppercase tracking-widest font-semibold text-emerald-600">Registering credentials...</p>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4" id="profile-registration-form">
                <div>
                  <label htmlFor="reg-name-input" className="block text-[9.5px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="reg-name-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter full identity"
                    className="w-full bg-white border border-gray-150 px-3 py-2 text-xs text-gray-900 tracking-wide outline-none focus:border-black transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="reg-email-input" className="block text-[9.5px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="reg-email-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@domain.com"
                    className="w-full bg-white border border-gray-150 px-3 py-2 text-xs text-gray-900 tracking-wide outline-none focus:border-black transition-colors"
                  />
                </div>

                {error && (
                  <p className="text-red-500 text-[11px] uppercase tracking-wide font-light">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-black hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-1.5"
                  id="profile-reg-submit-btn"
                >
                  Create Member Access
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
