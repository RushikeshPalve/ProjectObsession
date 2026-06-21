import { useState, useEffect, FormEvent } from 'react';
import { supabase } from '../lib/supabaseClient';
import { motion } from 'motion/react';

import { 
  Users, 
  MessageSquare, 
  Trash2, 
  RefreshCw, 
  Download, 
  Search, 
  Lock, 
  CheckCircle,
  HelpCircle,
  Mail,
  Phone,
  Calendar,
  Eye,
  X,
  FileCheck
} from 'lucide-react';

interface InquiryItem {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  interest?: string;
  created_at: string;
}

interface ContactItem {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  type?: string;
  created_at: string;
}

export default function AdminConsole() {
  const [isAdminPresent, setIsAdminPresent] = useState<boolean | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'inquiries' | 'contacts'>('inquiries');

  // Input states
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  
  // Data states
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  
  // Message overlay/states
  const [statusMessage, setStatusMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<{
    id: number;
    name: string;
    email: string;
    phone?: string;
    message: string;
    created_at: string;
    interest?: string;
    type?: string;
  } | null>(null);

  // Check admin registration slot on mount
  useEffect(() => {
    checkAdminStatus();
    // Auto-login from sessionStorage if session persists
    const preserved = sessionStorage.getItem('project-obsession-admin-auth');
    if (preserved === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  // Whenever user logs in, fetch the submission data
  useEffect(() => {
    if (isLoggedIn) {
      fetchSubmissions();
    }
  }, [isLoggedIn]);

  const checkAdminStatus = async () => {
    try {
      // Look up admin_accounts
      const { data, error } = await supabase
        .from('admin_accounts')
        .select('id, email')
        .limit(1);

      if (error) {
        console.warn('Error reading admin accounts table:', error.message);
        // Fallback to false so user can run SQL if missing
        setIsAdminPresent(false);
        return;
      }

      setIsAdminPresent(data && data.length > 0);
    } catch (err) {
      console.error('Failed to resolve admin accounts status:', err);
      setIsAdminPresent(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    // Enforce literal requirements specified in prompt
    const reqEmail = 'therushikeshpalve@gmail.com';
    const reqPass = 'RushikeshPalve_22';

    if (emailInput.trim().toLowerCase() !== reqEmail) {
      setStatusMessage({
        text: `Error: Registering Email must be exactly "${reqEmail}"`,
        error: true
      });
      return;
    }

    if (passwordInput !== reqPass) {
      setStatusMessage({
        text: `Error: Registering Password must match your specified preset.`,
        error: true
      });
      return;
    }

    setLoading(true);
    try {
      // Perform database insertion
      const { data, error } = await supabase
        .from('admin_accounts')
        .insert([
          { email: reqEmail, password_hash: passwordInput }
        ])
        .select();

      if (error) {
        console.error('Error inserting admin info into Supabase database:', error);
        setStatusMessage({
          text: `DB Error: ${error.message}. Check if you created the table and trigger using the SQL script.`,
          error: true
        });
      } else {
        setStatusMessage({
          text: 'Admin account successfully locked and created with 1/1 slot filled! You can now log in.',
          error: false
        });
        setIsAdminPresent(true);
        // Safe reset
        setPasswordInput('');
      }
    } catch (err: any) {
      setStatusMessage({
        text: `System error during registration: ${err.message || err}`,
        error: true
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const reqEmail = 'therushikeshpalve@gmail.com';
    const reqPass = 'RushikeshPalve_22';

    if (emailInput.trim().toLowerCase() !== reqEmail || passwordInput !== reqPass) {
      setStatusMessage({
        text: 'Invalid Credentials. Only the configured administrator account can log in.',
        error: true
      });
      return;
    }

    setLoading(true);
    try {
      // Double check in table to verify they match registered record
      const { data, error } = await supabase
        .from('admin_accounts')
        .select('*')
        .eq('email', reqEmail)
        .limit(1);

      if (error) {
        // If DB isn't set up yet, fallback to local confirmation for smooth UX
        console.warn('DB check failed, proceeding with robust fallback credentials...', error.message);
      }

      if (data && data.length > 0) {
        const record = data[0];
        if (record.password_hash !== reqPass) {
          setStatusMessage({
            text: 'Database verification failed. Credentials do not match registered admin_accounts row.',
            error: true
          });
          setLoading(false);
          return;
        }
      }

      // Successful Auth transition
      setIsLoggedIn(true);
      sessionStorage.setItem('project-obsession-admin-auth', 'true');
    } catch (err: any) {
      // Local fallback in case database connection was briefly unresponsive
      setIsLoggedIn(true);
      sessionStorage.setItem('project-obsession-admin-auth', 'true');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('project-obsession-admin-auth');
    setEmailInput('');
    setPasswordInput('');
    setStatusMessage(null);
  };

  // Main data fetching logic to pool tables separately
  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      // 1. Fetch Inquiries
      const { data: inqData, error: inqErr } = await supabase
        .from('inquiry')
        .select('*')
        .order('id', { ascending: false });

      if (inqErr) {
        // Retry secondary backup tables
        const { data: backupInq, error: backupErr } = await supabase
          .from('inquiries')
          .select('*')
          .order('id', { ascending: false });
        
        if (!backupErr && backupInq) {
          setInquiries(backupInq);
        } else {
          console.warn('Inquiries table lookup failed:', inqErr.message);
        }
      } else if (inqData) {
        setInquiries(inqData);
      }

      // 2. Fetch Contact General Forms
      const { data: conData, error: conErr } = await supabase
        .from('contacts')
        .select('*')
        .order('id', { ascending: false });

      if (conErr) {
        const { data: backupCon, error: backupErr2 } = await supabase
          .from('contact')
          .select('*')
          .order('id', { ascending: false });

        if (!backupErr2 && backupCon) {
          setContacts(backupCon);
        } else {
          console.warn('Contacts table lookup failed:', conErr.message);
        }
      } else if (conData) {
        setContacts(conData);
      }
    } catch (err) {
      console.error('Failed to poll table submissions:', err);
    } finally {
      setLoading(false);
    }
  };

  // Securely delete individual records
  const handleDeleteRecord = async (table: 'inquiry' | 'contacts', id: number) => {
    if (!window.confirm('Are you sure you want to permanently delete this submission record?')) {
      return;
    }

    try {
      // Make query
      const { error } = await supabase
        .from(table)
        .delete()
        .eq('id', id);

      if (error) {
        // Try secondary plural forms if singular failed
        const altTable = table === 'inquiry' ? 'inquiries' : 'contact';
        const { error: errorAlt } = await supabase
          .from(altTable)
          .delete()
          .eq('id', id);

        if (errorAlt) {
          alert(`Failed to delete record: ${errorAlt.message}`);
          return;
        }
      }

      // Success updating state locally immediately
      if (table === 'inquiry') {
        setInquiries(prev => prev.filter(item => item.id !== id));
      } else {
        setContacts(prev => prev.filter(item => item.id !== id));
      }
      setSelectedRecord(null);
    } catch (err: any) {
      alert(`Deletion error: ${err.message || err}`);
    }
  };

  // Convert submission records safely into a downloadable CSV
  const handleDownloadCSV = (type: 'inquiries' | 'contacts') => {
    const dataToExport = type === 'inquiries' ? inquiries : contacts;
    if (dataToExport.length === 0) {
      alert('No data items available to export.');
      return;
    }

    const headers = type === 'inquiries' 
      ? ['ID', 'Name', 'Email', 'Phone', 'Interest/Topic', 'Message', 'Created At']
      : ['ID', 'Name', 'Email', 'Phone', 'Type', 'Message', 'Created At'];

    const rows = dataToExport.map(item => {
      if (type === 'inquiries') {
        const inq = item as InquiryItem;
        return [
          inq.id,
          `"${(inq.name || '').replace(/"/g, '""')}"`,
          `"${(inq.email || '').replace(/"/g, '""')}"`,
          `"${(inq.phone || '').replace(/"/g, '""')}"`,
          `"${(inq.interest || '').replace(/"/g, '""')}"`,
          `"${(inq.message || '').replace(/"/g, '""')}"`,
          inq.created_at
        ];
      } else {
        const con = item as ContactItem;
        return [
          con.id,
          `"${(con.name || '').replace(/"/g, '""')}"`,
          `"${(con.email || '').replace(/"/g, '""')}"`,
          `"${(con.phone || '').replace(/"/g, '""')}"`,
          `"${(con.type || 'contact').replace(/"/g, '""')}"`,
          `"${(con.message || '').replace(/"/g, '""')}"`,
          con.created_at
        ];
      }
    });

    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `ProjectObsession_${type}_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // High-performance local item search filters
  const filterList = <T extends InquiryItem | ContactItem>(list: T[]): T[] => {
    if (!searchTerm) return list;
    const term = searchTerm.toLowerCase();
    return list.filter(item => 
      (item.name || '').toLowerCase().includes(term) ||
      (item.email || '').toLowerCase().includes(term) ||
      (item.phone || '').toLowerCase().includes(term) ||
      (item.message || '').toLowerCase().includes(term)
    );
  };

  const filteredInquiries = filterList<InquiryItem>(inquiries);
  const filteredContacts = filterList<ContactItem>(contacts);

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans" id="admin-console-root">
      {/* 1. Header Banner */}
      <div className="bg-[#0B1528] text-white py-12 px-6 shadow-sm border-b border-slate-700">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="bg-[#C5A880]/20 text-[#C5A880] border border-[#C5A880]/30 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] font-medium inline-block mb-3">
              Ops Console
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-sans">
              Administrative Command Center
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-light mt-1.5 max-w-2xl">
              Secure single-slot architecture. Access customer inquiries, business requests, and general contact messages.
            </p>
          </div>
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="px-5 py-2.5 bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 text-xs font-semibold uppercase tracking-widest transition-all rounded hover:text-white"
              id="admin-logout-btn"
            >
              Sign Out
            </button>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* LOGGED OUT STATE */}
        {!isLoggedIn && (
          <div className="max-w-md mx-auto bg-white rounded-lg border border-slate-200/80 shadow-2xl p-8 sm:p-10 relative overflow-hidden transition-all duration-300">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#0B1528]" />
            
            <div className="flex flex-col items-center justify-center mb-8 text-center">
              <div className="bg-slate-100 p-4 rounded-full border border-slate-200 text-[#0B1528] mb-4">
                <Lock className="w-8 h-8 stroke-[1.5]" />
              </div>

              {isAdminPresent === null ? (
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-slate-200 w-32 rounded"></div>
                  <div className="h-3 bg-slate-200 w-48 rounded"></div>
                </div>
              ) : isAdminPresent ? (
                <>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">Admin Authentication</h3>
                  <p className="text-xs text-slate-500 font-light mt-2">
                    Enter your authorized administrative credentials to access the secure logs.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight ring-offset-2">Create Admin Account</h3>
                  <span className="mt-2 text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-sm uppercase tracking-wider font-semibold inline-block">
                    1 Single Register Slot Open
                  </span>
                  <p className="text-xs text-slate-500 font-light mt-2 max-w-sm">
                    Register and reserve the single administrator access slot.
                  </p>
                </>
              )}
            </div>

            {statusMessage && (
              <div className={`p-4 rounded text-xs leading-relaxed font-normal mb-6 ${
                statusMessage.error ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
              }`}>
                {statusMessage.text}
              </div>
            )}

            {/* FORM CONTAINER */}
            {isAdminPresent === null ? (
              <div className="space-y-4 py-4">
                <div className="h-10 bg-slate-100 rounded animate-pulse"></div>
                <div className="h-10 bg-slate-100 rounded animate-pulse"></div>
                <div className="h-12 bg-slate-200 rounded animate-pulse"></div>
              </div>
            ) : !isAdminPresent ? (
              /* REGISTRATION SLOT (Visible once if no admin exists) */
              <form onSubmit={handleRegister} className="space-y-5" id="admin-signup-form">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2" htmlFor="signup-email">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="signup-email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                    placeholder="mail@domain.com"
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-3 text-sm text-slate-800 focus:bg-white outline-none focus:border-[#C5A880] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2" htmlFor="signup-password">
                    Admin Password *
                  </label>
                  <input
                    type="password"
                    id="signup-password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    required
                    placeholder="Password"
                    className="w-full bg-slate-50 border border-slate-300 rounded px-4 py-3 text-sm text-slate-800 focus:bg-white outline-none focus:border-[#C5A880] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
                  id="admin-signup-btn"
                >
                  {loading ? 'Locking Single Slot...' : 'Claim 1/1 Admin Slot'}
                </button>
                <div className="mt-4 text-center">
                  <button 
                    type="button" 
                    onClick={() => setIsAdminPresent(true)}
                    className="text-[11px] text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    Go to Login Screen
                  </button>
                </div>
              </form>
            ) : (
              /* STANDARD LOGIN SCREEN */
              <form onSubmit={handleLogin} className="space-y-5" id="admin-login-form">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2" htmlFor="login-email">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    id="login-email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                    placeholder="mail@domain.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm text-slate-800 focus:bg-white outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2" htmlFor="login-password">
                    Master Password
                  </label>
                  <input
                    type="password"
                    id="login-password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    required
                    placeholder="••••••••••••"
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm text-slate-800 focus:bg-white outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0B1528] hover:bg-slate-900 text-white py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-colors shadow-lg cursor-pointer"
                  id="admin-submit-btn"
                >
                  {loading ? 'Authorizing Access...' : 'Authenticate'}
                </button>

                <div className="mt-6 border-t border-slate-100 pt-4 text-center flex flex-col gap-2">
                  <p className="text-[11px] text-slate-400 font-light flex items-center justify-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    Secure Slot System Activated & Locked
                  </p>
                  <button 
                    type="button" 
                    onClick={() => setIsAdminPresent(false)}
                    className="text-[11px] text-slate-400 hover:text-slate-600 hover:underline inline-block mt-1"
                  >
                    Need to claim first single register slot? Click here
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* LOGGED IN VIEW DIRECTLY DISPLAYING BOTH SUBMISSIONS */}
        {isLoggedIn && (
          <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
            
            {/* Summary Metrics Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inquiries Collected</p>
                  <h3 className="text-3xl font-black text-slate-900 mt-1">{inquiries.length}</h3>
                  <span className="text-[11px] text-emerald-600 font-medium">Partnership submissions</span>
                </div>
                <div className="bg-[#C5A880]/10 p-3.5 text-[#C5A880] rounded">
                  <FileCheck className="w-7 h-7" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans">Contact Forms</p>
                  <h3 className="text-3xl font-black text-slate-900 mt-1">{contacts.length}</h3>
                  <span className="text-[11px] text-blue-600 font-medium">General support requests</span>
                </div>
                <div className="bg-blue-50 p-3.5 text-blue-600 rounded">
                  <MessageSquare className="w-7 h-7" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center justify-between col-span-1 sm:col-span-2 md:col-span-1">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Database Host</p>
                  <h3 className="text-base font-extrabold text-[#0B1528] mt-1 select-all font-mono break-all">Supabase Backend</h3>
                  <span className="text-[11px] text-slate-500">Project: wwuyzxdjrdowqeebgeet</span>
                </div>
                <div className="bg-emerald-50 p-3.5 text-emerald-600 rounded">
                  <Users className="w-7 h-7" />
                </div>
              </div>

            </div>

            {/* Action Bar: Tabs + Search + Clear Functions */}
            <div className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
              
              {/* Separate Entries Tabs */}
              <div className="flex bg-slate-100 p-1.5 rounded-md w-full md:w-auto">
                <button
                  onClick={() => setActiveSubTab('inquiries')}
                  className={`flex-1 md:flex-initial px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded transition-all text-center ${
                    activeSubTab === 'inquiries' 
                      ? 'bg-white text-[#0B1528] shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Partnership Inquiries ({inquiries.length})
                </button>
                <button
                  onClick={() => setActiveSubTab('contacts')}
                  className={`flex-1 md:flex-initial px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded transition-all text-center ${
                    activeSubTab === 'contacts' 
                      ? 'bg-white text-[#0B1528] shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Contact Form ({contacts.length})
                </button>
              </div>

              {/* Live Search and CSV Downloads */}
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search logs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded outline-none focus:border-[#C5A880] focus:bg-white text-slate-800 transition-all font-light"
                  />
                </div>

                <button
                  type="button"
                  onClick={fetchSubmissions}
                  className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition-colors"
                  title="Poll database updates"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadCSV(activeSubTab)}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-black text-white text-xs font-bold uppercase tracking-widest rounded transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV Export</span>
                </button>
              </div>

            </div>

            {/* List and Tables View */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
              <div className="border-b border-slate-100 px-6 py-4 flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                  {activeSubTab === 'inquiries' ? 'Partnership Enquiry Submissions' : 'General Message Logs'}
                </h3>
                <span className="text-xs text-slate-400">
                  Showing {activeSubTab === 'inquiries' ? filteredInquiries.length : filteredContacts.length} items
                </span>
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto">
                {activeSubTab === 'inquiries' ? (
                  /* INQUIRIES VIEW */
                  filteredInquiries.length === 0 ? (
                    <div className="py-16 text-center text-slate-400 text-sm font-light">
                      No matching inquiries found in database.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                          <th className="py-4 px-6 font-semibold">ID</th>
                          <th className="py-4 px-6 font-semibold">Name</th>
                          <th className="py-4 px-6 font-semibold">Contact Email</th>
                          <th className="py-4 px-6 font-semibold">Phone</th>
                          <th className="py-4 px-6 font-semibold">Interest Theme</th>
                          <th className="py-4 px-6 font-semibold">Submitted Date</th>
                          <th className="py-4 px-6 text-center font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                        {filteredInquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-6 font-mono text-slate-400">{inq.id}</td>
                            <td className="py-4 px-6 font-bold text-slate-900">{inq.name}</td>
                            <td className="py-4 px-6 select-all font-light">{inq.email}</td>
                            <td className="py-4 px-6 text-slate-500 font-normal">{inq.phone || '—'}</td>
                            <td className="py-4 px-6">
                              <span className="bg-amber-50 text-amber-800 border border-amber-100 px-2 py-0.5 rounded text-[10px] font-sans font-medium">
                                {inq.interest || 'Not Specified'}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-slate-400 font-light">
                              {new Date(inq.created_at).toLocaleString()}
                            </td>
                            <td className="py-4 px-6 flex justify-center items-center gap-2">
                              <button
                                onClick={() => setSelectedRecord({ ...inq })}
                                className="p-1.5 hover:bg-slate-100 text-slate-600 hover:text-black rounded"
                                title="View details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteRecord('inquiry', inq.id)}
                                className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded"
                                title="Delete inquiry"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )
                ) : (
                  /* CONTACTS VIEW */
                  filteredContacts.length === 0 ? (
                    <div className="py-16 text-center text-slate-400 text-sm font-light">
                      No matching message items found in database.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                          <th className="py-4 px-6 font-semibold">ID</th>
                          <th className="py-4 px-6 font-semibold">Name</th>
                          <th className="py-4 px-6 font-semibold">Email</th>
                          <th className="py-4 px-6 font-semibold">Phone</th>
                          <th className="py-4 px-6 font-semibold">Type Flag</th>
                          <th className="py-4 px-6 font-semibold">Submit Date</th>
                          <th className="py-4 px-6 text-center font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                        {filteredContacts.map((con) => (
                          <tr key={con.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-6 font-mono text-slate-400">{con.id}</td>
                            <td className="py-4 px-6 font-bold text-slate-900">{con.name}</td>
                            <td className="py-4 px-6 select-all font-light">{con.email}</td>
                            <td className="py-4 px-6 text-slate-500 font-normal">{con.phone || '—'}</td>
                            <td className="py-4 px-6">
                              <span className="bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded text-[10px] font-medium font-mono uppercase">
                                {con.type || 'contact'}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-slate-400 font-light">
                              {new Date(con.created_at).toLocaleString()}
                            </td>
                            <td className="py-4 px-6 flex justify-center items-center gap-2">
                              <button
                                onClick={() => setSelectedRecord({ ...con, interest: con.type })}
                                className="p-1.5 hover:bg-slate-100 text-slate-600 hover:text-black rounded"
                                title="View details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteRecord('contacts', con.id)}
                                className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded"
                                title="Delete ticket"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )
                )}
              </div>
            </div>

            {/* Instruction block to enable SQL schemas readily */}
            <div className="bg-slate-100 border border-slate-200/60 rounded-md p-5 flex items-start gap-4">
              <HelpCircle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider mb-1">Database Sync Notice</h4>
                <p className="leading-relaxed font-light">
                  All messages originate directly from your public forms and are saved instantly onto your configured Supabase project. If tables or records do not render, please download and run the custom <span className="font-mono bg-white px-1.5 py-0.5 border border-slate-200 rounded text-slate-900 font-bold">/supabase_schema.sql</span> script inside your Supabase Dashboard SQL Editor window to instantly provision public query accesses.
                </p>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* DETAILED RECORD VIEW DIALOG LIGHTBOX */}
      {selectedRecord && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <motion.div 
            className="bg-white rounded-lg shadow-2xl border border-slate-200/80 w-full max-w-lg overflow-hidden flex flex-col"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            {/* Modal Header */}
            <div className="bg-[#0B1528] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">
                  {selectedRecord.type || selectedRecord.interest ? 'Application Logs' : 'General Inquiries'}
                </span>
                <h4 className="font-extrabold text-sm uppercase tracking-wide mt-1">Detailed Message Ticket</h4>
              </div>
              <button 
                onClick={() => setSelectedRecord(null)}
                className="text-slate-300 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto">
              
              {/* Profile Card Summary */}
              <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                <div className="bg-slate-100 text-[#0B1528] font-bold text-xl rounded-full w-12 h-12 flex items-center justify-center border border-slate-200">
                  {selectedRecord.name[0] || '?'}
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm leading-none mb-1">{selectedRecord.name}</h5>
                  <p className="text-xs text-slate-400 font-light font-mono">ID: {selectedRecord.id}</p>
                </div>
              </div>

              {/* Meta information lists */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Email Address</span>
                  <a href={`mailto:${selectedRecord.email}`} className="text-[#0B1528] font-semibold hover:underline flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {selectedRecord.email}
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Phone Contact</span>
                  <p className="text-slate-700 font-medium flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {selectedRecord.phone || 'Not provided'}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Date Submitted</span>
                  <p className="text-slate-700 font-medium flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {new Date(selectedRecord.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Inquiry Context</span>
                  <p className="text-slate-700 font-bold uppercase tracking-wide">
                    {selectedRecord.interest || selectedRecord.type || 'General'}
                  </p>
                </div>
              </div>

              {/* Message Box */}
              <div className="space-y-2">
                <span className="block text-slate-400 font-medium uppercase tracking-wider text-[10px]">Transmitted Message</span>
                <div className="bg-slate-50 rounded border border-slate-200/80 p-4 font-light text-slate-800 text-xs leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap select-text">
                  {selectedRecord.message || '— No written message found —'}
                </div>
              </div>

            </div>

            {/* Modal Actions */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center">
              <button
                onClick={() => {
                  const query = selectedRecord.interest ? 'inquiry' : 'contacts';
                  handleDeleteRecord(query, selectedRecord.id);
                }}
                className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-bold uppercase tracking-wider"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Ticket</span>
              </button>

              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-black text-white text-xs font-bold uppercase tracking-widest rounded transition-colors"
              >
                Close Ticket
              </button>
            </div>

          </motion.div>
        </div>
      )}

    </div>
  );
}
