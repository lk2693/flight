'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Eye, EyeOff, Plane, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

export default function AuthPage() {
  const t = useTranslations('auth');
  const locale = useLocale();
  const router = useRouter();
  const { user, login, register, isLoading, loginDemo } = useAuth();
  const prefix = locale === 'en' ? '' : `/${locale}`;

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '',
  });

  // Redirect if already logged in
  useEffect(() => {
    if (user) router.push(`${prefix}/dashboard`);
  }, [user, router, prefix]);

  const update = (k: string, v: string) => {
    setError('');
    setForm((f) => ({ ...f, [k]: v }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return; }
    try {
      await login(form.email, form.password);
      router.push(`${prefix}/dashboard`);
    } catch { setError('Invalid credentials. Please try again.'); }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.password) {
      setError('Please fill in all required fields.'); return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.'); return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.'); return;
    }
    try {
      await register({ firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone, password: form.password });
      setSuccess(true);
      setTimeout(() => router.push(`${prefix}/dashboard`), 2000);
    } catch { setError('Something went wrong. Please try again.'); }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fbf9f9] px-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-[#9F7540]/10 flex items-center justify-center mx-auto mb-6">
            <Check size={36} className="text-[#9F7540]" />
          </div>
          <h2 className="text-4xl font-bold text-[#1b1c1c] mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
            {t('successTitle')}
          </h2>
          <p className="text-[#747878] text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>{t('successSub')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left — decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1200&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-black/50" />
        <div className="relative z-10 flex flex-col justify-between p-16 w-full">
          <p className="text-[22px] font-bold text-white tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
            AERO<span style={{ color: '#9F7540' }}>VOYAGE</span>
          </p>
          <div>
            <div className="flex items-center gap-2 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
              <span className="text-white/70 text-xs font-semibold tracking-widest uppercase">AeroMiles</span>
            </div>
            <h2 className="text-white text-5xl font-bold mb-4 leading-tight" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
              {tab === 'login' ? t('welcomeBack') : t('joinTitle')}
            </h2>
            <p className="text-white/60 text-lg max-w-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              {tab === 'login' ? t('loginSub') : t('joinSub')}
            </p>
            {/* Miles illustration */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              {[['34,750', 'AeroMiles'], ['Voyager', 'Tier Status'], ['3', 'Bookings']].map(([val, label]) => (
                <div key={label} className="glass-light rounded-2xl p-4">
                  <p className="text-white text-xl font-bold" style={{ fontFamily: 'Manrope, sans-serif' }}>{val}</p>
                  <p className="text-white/50 text-xs mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-24 bg-[#fbf9f9]">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <p className="lg:hidden text-xl font-bold mb-8 text-center" style={{ fontFamily: 'Manrope, sans-serif' }}>
            AERO<span style={{ color: '#9F7540' }}>VOYAGE</span>
          </p>

          {/* Tabs */}
          <div className="flex bg-[#efeded] rounded-full p-1 mb-8">
            {(['login', 'register'] as const).map((t_) => (
              <button
                key={t_}
                onClick={() => { setTab(t_); setError(''); }}
                className={cn(
                  'flex-1 py-2.5 rounded-full text-sm font-semibold transition-all',
                  tab === t_ ? 'bg-white text-[#1b1c1c] shadow-sm' : 'text-[#747878]'
                )}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {t_ === 'login' ? t('loginTab') : t('registerTab')}
              </button>
            ))}
          </div>

          {/* Login form */}
          {tab === 'login' && (
            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('emailLabel')}</label>
                <input
                  type="email" required value={form.email} onChange={(e) => update('email', e.target.value)}
                  placeholder="you@example.com"
                  className="bg-white border border-[#E8E3DA] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('passwordLabel')}</label>
                  <button type="button" className="text-xs text-[#9F7540] hover:underline">{t('forgotPassword')}</button>
                </div>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'} required value={form.password} onChange={(e) => update('password', e.target.value)}
                    placeholder={t('passwordPlaceholder')}
                    className="w-full bg-white border border-[#E8E3DA] rounded-2xl px-5 py-4 pr-12 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#747878]">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                type="submit" disabled={isLoading}
                className="flex items-center justify-center gap-2 bg-[#1b1c1c] text-white font-semibold py-4 rounded-full hover:bg-[#9F7540] transition-all duration-300 disabled:opacity-60 mt-2"
              >
                {isLoading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{t('loginBtn')} <ArrowRight size={16} /></>}
              </button>

              {/* Demo divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#E8E3DA]" />
                <span className="text-xs text-[#c4c7c7] font-medium">or</span>
                <div className="flex-1 h-px bg-[#E8E3DA]" />
              </div>

              {/* Demo login */}
              <button
                type="button"
                onClick={() => { loginDemo(); router.push(`${prefix}/dashboard`); }}
                className="flex items-center justify-center gap-3 border border-[#9F7540]/40 text-[#9F7540] font-semibold py-4 rounded-full hover:bg-[#9F7540]/8 transition-all duration-300 text-sm"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Try Demo Account
                <span className="text-[10px] font-bold bg-[#9F7540]/10 text-[#9F7540] px-2.5 py-1 rounded-full tracking-widest uppercase">Elite Member</span>
              </button>
              <p className="text-center text-sm text-[#747878]">
                {t('noAccount')}{' '}
                <button type="button" onClick={() => setTab('register')} className="text-[#9F7540] font-semibold hover:underline">
                  {t('registerTab')}
                </button>
              </p>
            </form>
          )}

          {/* Register form */}
          {tab === 'register' && (
            <form onSubmit={handleRegister} className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('firstNameLabel')}</label>
                  <input
                    required value={form.firstName} onChange={(e) => update('firstName', e.target.value)}
                    placeholder={t('namePlaceholder')}
                    className="bg-white border border-[#E8E3DA] rounded-2xl px-4 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('lastNameLabel')}</label>
                  <input
                    required value={form.lastName} onChange={(e) => update('lastName', e.target.value)}
                    placeholder={t('lastNamePlaceholder')}
                    className="bg-white border border-[#E8E3DA] rounded-2xl px-4 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('emailLabel')}</label>
                <input
                  type="email" required value={form.email} onChange={(e) => update('email', e.target.value)}
                  placeholder="you@example.com"
                  className="bg-white border border-[#E8E3DA] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('phoneLabel')}</label>
                <input
                  type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)}
                  placeholder="+44 7700 900 000"
                  className="bg-white border border-[#E8E3DA] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('passwordLabel')}</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'} required value={form.password} onChange={(e) => update('password', e.target.value)}
                    placeholder={t('passwordPlaceholder')}
                    className="w-full bg-white border border-[#E8E3DA] rounded-2xl px-5 py-4 pr-12 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#747878]">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('confirmPasswordLabel')}</label>
                <input
                  type="password" required value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)}
                  placeholder={t('passwordPlaceholder')}
                  className="bg-white border border-[#E8E3DA] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                type="submit" disabled={isLoading}
                className="flex items-center justify-center gap-2 bg-[#1b1c1c] text-white font-semibold py-4 rounded-full hover:bg-[#9F7540] transition-all duration-300 disabled:opacity-60 mt-2"
              >
                {isLoading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{t('registerBtn')} <Plane size={16} /></>}
              </button>
              <p className="text-center text-xs text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t('agreeTo')}{' '}
                <span className="text-[#9F7540] hover:underline cursor-pointer">{t('termsLink')}</span>
                {' '}{t('andText')}{' '}
                <span className="text-[#9F7540] hover:underline cursor-pointer">{t('privacyLink')}</span>.
              </p>
              <p className="text-center text-sm text-[#747878]">
                {t('hasAccount')}{' '}
                <button type="button" onClick={() => setTab('login')} className="text-[#9F7540] font-semibold hover:underline">
                  {t('loginTab')}
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
