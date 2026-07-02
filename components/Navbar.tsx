'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import LanguageSwitcher from './LanguageSwitcher';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLangMobile, setShowLangMobile] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Build locale-prefixed hrefs
  const prefix = locale === 'de' ? '' : `/${locale}`;

  const navLinks = [
    { href: `${prefix}/flights`, label: t('flights') },
    { href: `${prefix}/stays`, label: t('stays') },
    { href: `${prefix}/destinations`, label: t('destinations') },
    { href: `${prefix}/experiences`, label: t('experiences') },
    { href: `${prefix}/events`, label: t('events') },
    { href: `${prefix}/concierge`, label: t('concierge') },
  ];

  return (
    <>
      {/* Desktop nav — floating pill */}
      <header className="fixed top-5 inset-x-0 z-50 flex justify-center px-5">
        <nav className="glass-white rounded-full w-full max-w-5xl flex items-center justify-between px-6 py-3 shadow-card">
          {/* Logo */}
          <Link href={`${prefix}/`} className="flex items-center gap-2 shrink-0">
            <span
              className="text-[17px] font-bold tracking-tight"
              style={{ fontFamily: 'Manrope, sans-serif', color: '#1b1c1c' }}
            >
              AERO<span style={{ color: '#9F7540' }}>VOYAGE</span>
            </span>
          </Link>

          {/* Links — desktop */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                    pathname === l.href || pathname === l.href + '/'
                      ? 'bg-[#1b1c1c] text-white'
                      : 'text-[#444748] hover:bg-[#efeded] hover:text-[#1b1c1c]'
                  )}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            {user ? (
              /* Logged-in state */
              <div className="hidden md:flex items-center gap-2">
                {/* Miles chip */}
                <Link
                  href={`${prefix}/dashboard`}
                  className="flex items-center gap-2 bg-[#9F7540]/10 hover:bg-[#9F7540]/20 px-3 py-2 rounded-full transition-all"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
                  <span className="text-[#9F7540] text-sm font-semibold">{user.miles.toLocaleString()} miles</span>
                </Link>
                {/* Avatar dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 bg-[#1b1c1c] text-white text-sm font-semibold pl-3 pr-4 py-2 rounded-full hover:bg-[#2d2c2c] transition-all"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#9F7540] flex items-center justify-center text-xs font-bold">
                      {user.firstName.charAt(0)}
                    </div>
                    {user.firstName}
                  </button>
                  {showUserMenu && (
                    <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-[#E8E3DA] overflow-hidden z-50 min-w-[180px]">
                      <Link href={`${prefix}/dashboard`} onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#1b1c1c] hover:bg-[#f5f3f3] transition-all">
                        <LayoutDashboard size={14} className="text-[#9F7540]" /> Dashboard
                      </Link>
                      <Link href={`${prefix}/dashboard`} onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#1b1c1c] hover:bg-[#f5f3f3] transition-all">
                        <User size={14} className="text-[#9F7540]" /> Profile
                      </Link>
                      <div className="border-t border-[#E8E3DA]" />
                      <button onClick={() => { logout(); setShowUserMenu(false); }}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-all">
                        <LogOut size={14} /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Logged-out state */
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href={`${prefix}/auth`}
                  className="text-sm font-medium text-[#444748] hover:text-[#1b1c1c] transition-colors px-3 py-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Sign In
                </Link>
                <Link
                  href={`${prefix}/concierge`}
                  className="bg-[#1b1c1c] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#9F7540] transition-all duration-300 whitespace-nowrap"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {t('requestOffer')}
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-[#1b1c1c]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl flex flex-col pt-24 px-6 pb-10 overflow-y-auto">
          <ul className="flex flex-col gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block px-5 py-4 rounded-2xl text-lg font-semibold transition-all',
                    pathname === l.href
                      ? 'bg-[#1b1c1c] text-white'
                      : 'text-[#1b1c1c] hover:bg-[#efeded]'
                  )}
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Language switcher in mobile */}
          <div className="mt-8">
            <button
              onClick={() => setShowLangMobile(!showLangMobile)}
              className="w-full flex items-center justify-between px-5 py-4 rounded-2xl border border-[#E8E3DA] text-[#444748] font-medium text-base mb-2"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <span>🌐 Language</span>
              <X size={16} className={cn('transition-transform', !showLangMobile && 'rotate-45')} />
            </button>
            {showLangMobile && <LanguageSwitcher compact />}
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-6">
            {user ? (
              <>
                <div className="flex items-center gap-3 px-5 py-4 bg-[#9F7540]/10 rounded-2xl">
                  <div className="w-9 h-9 rounded-full bg-[#9F7540] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {user.firstName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1b1c1c] text-sm">{user.firstName} {user.lastName}</p>
                    <p className="text-[#9F7540] text-xs font-medium">{user.miles.toLocaleString()} miles</p>
                  </div>
                </div>
                <Link href={`${prefix}/dashboard`} onClick={() => setMobileOpen(false)}
                  className="text-center py-4 rounded-full border border-[#E8E3DA] text-[#1b1c1c] font-semibold text-base">
                  Dashboard
                </Link>
                <button onClick={() => { logout(); setMobileOpen(false); }}
                  className="text-center py-4 rounded-full border border-red-100 text-red-500 font-semibold text-base">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href={`${prefix}/auth`} onClick={() => setMobileOpen(false)}
                  className="text-center py-4 rounded-full border border-[#E8E3DA] text-[#1b1c1c] font-semibold text-base">
                  Sign In
                </Link>
                <Link href={`${prefix}/concierge`} onClick={() => setMobileOpen(false)}
                  className="text-center py-4 rounded-full bg-[#1b1c1c] text-white font-semibold text-base">
                  {t('requestOffer')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
