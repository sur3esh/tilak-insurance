'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, ShoppingBag, Phone, MapPin, User, LogOut, Settings, Plus } from 'lucide-react';
import { PRIMARY_NAV, CONTACT_INFO } from '@/constants';
import { supabase } from '@/lib/supabase';

// --- INDIA FLAG STYLE VARIABLE 🇮🇳 ---
const profileStyle = {
  // Tiranga Gradient: Saffron -> White -> Green
  background: 'linear-gradient(to bottom, #FF9933 0% 33.33%, #FFFFFF 33.33% 66.66%, #138808 66.66% 100%)',
  color: '#000080', // Navy Blue Text (Ashoka Chakra Color)
  border: '1px solid #d1d5db',
  textShadow: '0px 0px 2px rgba(255, 255, 255, 0.5)'
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      listener.subscription.unsubscribe();
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsProfileMenuOpen(false);
    setShowAuthModal(false);
    window.location.reload();
  };

  const toSlug = (value: string) =>
    value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return (
    <>
      <nav className="fixed w-full z-50 bg-white border-b border-slate-200">
        {/* Top Bar */}
        <div className="hidden lg:block bg-[#abafb8] text-black/80 py-2 text-[11px] tracking-wide">
          <div className="container mx-auto px-6 flex justify-between items-center">
            <div className="flex gap-6 items-center">
              <span className="flex items-center gap-1.5"><Phone size={12} className="text-amber-400" /> {CONTACT_INFO.phone}</span>
              <span className="flex items-center gap-1.5"><MapPin size={12} className="text-amber-400" /> {CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-center gap-4"><span>{CONTACT_INFO.workingHours}</span></div>
          </div>
        </div>

        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="h-10 w-10 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                <img src="/images/logo.jpg" alt="Tilak Life" className="h-9 w-9 rounded-full object-cover" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#0A1128]">TILAK<span className="text-blue-600 font-serif italic">LIFE</span></h1>
                <p className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-bold">Elite Wealth & Security</p>
              </div>
            </Link>

            {/* Desktop Navigation (FIXED HOVER ISSUE) */}
            <div className="hidden lg:flex items-center gap-8 h-full">
              {PRIMARY_NAV.map((link) => (
                <div 
                  key={link.label} 
                  className="relative group h-full flex items-center" 
                  onMouseEnter={() => setActiveDropdown(link.label)} 
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  
                  <Link 
                    href={link.href} 
                    className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors py-4"
                  >
                    {link.label}
                    {link.subLinks && <ChevronDown size={14} className={`transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />}
                  </Link>

                  {link.subLinks && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 pt-2 w-64 z-50">
                      <div className="bg-white shadow-xl border border-slate-100 rounded-xl py-2">
                        {link.subLinks.map((sub) => (
                          <Link 
                            key={sub} 
                            href={`/policy/${toSlug(sub)}`} 
                            className="block px-6 py-2.5 text-sm text-slate-600 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                          >
                            {sub}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-5">
              <Link href="/buy-policy" className="bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2">
                <ShoppingBag size={18} /> Buy Policy Online
              </Link>

              {/* Profile Section */}
              <div className="relative group" ref={menuRef}>
                {user ? (
                  <>
                    {/* --- INDIA FLAG BUTTON --- */}
                    <button
                      onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                      style={profileStyle}
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-sm transition-all hover:scale-105"
                    >
                      {user.email?.[0].toUpperCase()}
                    </button>

                    {!isProfileMenuOpen && (
                      <div className="absolute top-full right-0 mt-2 hidden group-hover:block z-50">
                        <div className="bg-slate-800 text-white text-xs px-3 py-1.5 rounded-md shadow-lg whitespace-nowrap opacity-90">
                          <p className="font-semibold">Tilak Life Account</p>
                          <p className="text-slate-300">{user.email}</p>
                        </div>
                      </div>
                    )}

                    {isProfileMenuOpen && (
                      <div className="absolute right-0 top-full mt-3 w-[350px] bg-[#F7F9FC] rounded-[28px] shadow-2xl border border-slate-200 p-4 z-[100] transform origin-top-right transition-all">
                        <div className="bg-white rounded-[24px] p-6 text-center shadow-sm border border-slate-100 relative overflow-hidden">
                           <button onClick={() => setIsProfileMenuOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-black"><X size={20} /></button>
                           <p className="text-sm font-medium text-slate-600 mb-4">{user.email}</p>
                           
                           <div className="relative inline-block mb-3">
                             {/* --- INDIA FLAG BIG AVATAR --- */}
                             <div style={profileStyle} className="w-20 h-20 rounded-full text-4xl flex items-center justify-center font-bold mx-auto shadow-inner">
                               {user.email?.[0].toUpperCase()}
                             </div>
                             <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md">
                               <div className="bg-slate-100 rounded-full p-1 cursor-pointer hover:bg-slate-200">
                                  <Settings size={14} className="text-slate-600"/>
                               </div>
                             </div>
                           </div>

                           <h3 className="text-xl font-medium text-[#0A1128] mb-6">Hi, {user.email?.split('@')[0]}!</h3>

                           <Link href="/profile" onClick={() => setIsProfileMenuOpen(false)}>
                             <div className="border border-slate-300 rounded-full px-6 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors inline-block mb-2">
                               Manage your Tilak Account
                             </div>
                           </Link>
                        </div>

                        <div className="flex items-center justify-center gap-2 mt-4 mb-2">
                           <button onClick={handleLogout} className="flex items-center gap-2 px-5 py-3 rounded-l-full bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium border border-slate-200 transition-colors shadow-sm"><LogOut size={18} /> Sign out</button>
                           <button className="flex items-center gap-2 px-5 py-3 rounded-r-full bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium border-l-0 border border-slate-200 transition-colors shadow-sm"><Plus size={18} /> Add acc</button>
                        </div>
                        <div className="text-center mt-4"><p className="text-[10px] text-slate-400 hover:underline cursor-pointer">Privacy Policy • Terms of Service</p></div>
                      </div>
                    )}
                  </>
                ) : (
                  <button onClick={() => setShowAuthModal(true)} className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors flex items-center justify-center">
                    <User size={20} />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-[#0A1128]">{isOpen ? <X size={28} /> : <Menu size={28} />}</button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-6 h-screen overflow-y-auto">
             {PRIMARY_NAV.map((link) => (
              <div key={link.label} className="mb-4">
                <Link href={link.href} onClick={() => setIsOpen(false)} className="text-lg font-semibold text-slate-800 block py-2">{link.label}</Link>
                {link.subLinks && (
                    <div className="ml-4 mt-2 space-y-1">
                        {link.subLinks.map((sub) => (
                            <Link 
                                key={sub} 
                                href={`/policy/${toSlug(sub)}`} 
                                onClick={() => setIsOpen(false)} 
                                className="block text-sm text-slate-600 py-1 hover:text-amber-600"
                            >
                                {sub}
                            </Link>
                        ))}
                    </div>
                )}
              </div>
            ))}
            <Link href="/buy-policy" onClick={() => setIsOpen(false)} className="block w-full text-center bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] py-3 rounded-full font-bold mt-6 shadow-lg">Buy Policy Online</Link>

             <div className="mt-8 pt-8 border-t border-slate-200">
              {user ? (
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                   {/* Mobile Avatar INDIA FLAG */}
                   <div style={profileStyle} className="w-16 h-16 mx-auto rounded-full flex items-center justify-center font-bold text-2xl mb-3 shadow-md">
                      {user.email?.[0].toUpperCase()}
                   </div>
                   <p className="text-lg font-bold text-slate-900">{user.email}</p>
                   <p className="text-sm text-slate-500 mb-4">Hi, {user.email?.split('@')[0]}!</p>
                   <button onClick={handleLogout} className="w-full bg-white border border-slate-200 text-red-600 py-2 rounded-lg text-sm font-semibold shadow-sm">Sign Out</button>
                </div>
              ) : (
                <button onClick={() => { setShowAuthModal(true); setIsOpen(false); }} className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold"><User size={18} /> Login / Register</button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-6 text-slate-400 hover:text-slate-700 transition-colors"><X size={24} /></button>
            <h2 className="text-2xl font-bold text-center mb-8 text-[#0A1128]">Welcome to Tilak Life</h2>
            <AuthForm onClose={() => setShowAuthModal(false)} />
          </div>
        </div>
      )}
    </>
  );
};

// Auth Form Component
function AuthForm({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    let result;
    if (isRegister) {
      result = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: typeof window !== 'undefined' ? `${window.location.origin}/auth/callback` : undefined } });
    } else {
      result = await supabase.auth.signInWithPassword({ email, password });
    }
    const { data, error: authError } = result;
    if (authError) { setError(authError.message); } else { if (isRegister && !data.session) { setError("Signup successful! Please check your email."); } else { onClose(); window.location.reload(); } }
    setLoading(false);
  };

  return (
    <div className="space-y-5">
      <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-3.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 text-black placeholder:text-slate-400" required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-3.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 text-black placeholder:text-slate-400" required />
      <button onClick={handleSubmit} disabled={loading} className="w-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] py-3.5 rounded-xl font-bold shadow-md hover:shadow-lg transition-transform active:scale-95 disabled:opacity-70">{loading ? 'Processing...' : (isRegister ? 'Create Account' : 'Sign In')}</button>
      <p className="text-center text-sm text-slate-600">{isRegister ? 'Already have an account?' : "Don't have an account?"} <button type="button" onClick={() => setIsRegister(!isRegister)} className="text-amber-600 font-bold hover:underline ml-1">{isRegister ? 'Sign In' : 'Register'}</button></p>
      {error && <p className="text-red-600 text-center text-sm bg-red-50 py-2 rounded-lg">{error}</p>}
    </div>
  );
}

export default Navbar;