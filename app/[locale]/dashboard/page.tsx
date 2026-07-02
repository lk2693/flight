'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import {
  Plane, MapPin, CreditCard, Settings, LogOut, Plus, Trash2,
  Crown, Star, TrendingUp, Calendar, ChevronRight, Check, X,
  Headphones, Clock, Users, ArrowRight, Wind, Gift, Lock,
  Hotel, Sparkles, Zap, Bell, Download, Car, Phone,
} from 'lucide-react';
import { useAuth, type SavedCard, type ConciergeRequest } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import BoardingPassModal from '@/components/BoardingPassModal';

type Tab = 'overview' | 'bookings' | 'concierge' | 'redeem' | 'cards' | 'settings' | 'notifications';

const TIER_MILESTONES = { voyager: 50_000, elite: 200_000, prestige: Infinity };
const TIER_COLORS = {
  voyager: { bg: 'bg-[#efeded]', text: 'text-[#747878]', accent: '#747878' },
  elite: { bg: 'bg-[#9F7540]/10', text: 'text-[#9F7540]', accent: '#9F7540' },
  prestige: { bg: 'bg-[#1b1c1c]/10', text: 'text-[#1b1c1c]', accent: '#1b1c1c' },
};

const CARD_BRAND_COLORS: Record<string, string> = {
  visa: '#1a1f71',
  mastercard: '#eb001b',
  amex: '#007bc1',
};

function CardBrandIcon({ brand }: { brand: SavedCard['brand'] }) {
  const labels = { visa: 'VISA', mastercard: 'MC', amex: 'AMEX' };
  return (
    <span className="text-xs font-black tracking-widest" style={{ color: CARD_BRAND_COLORS[brand] }}>
      {labels[brand]}
    </span>
  );
}

function extractIATA(str: string): string {
  const m = str.match(/\(([A-Z]{3})\)/);
  return m ? m[1] : str.slice(0, 3).toUpperCase();
}
function extractCity(str: string): string {
  return str.split(' (')[0];
}

const CONCIERGE_STEPS: { key: ConciergeRequest['status']; label: string }[] = [
  { key: 'submitted',  label: 'Submitted'    },
  { key: 'review',     label: 'Under Review' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'completed',  label: 'Completed'    },
];
const CONCIERGE_ORDER = ['submitted', 'review', 'in_progress', 'completed'] as const;

/* ─── Redemption catalogue ───────────────────────────────────────────────── */
interface RedeemOption {
  id: string;
  cat: 'Flights' | 'Stays' | 'Experiences' | 'Upgrades';
  title: string;
  desc: string;
  miles: number;
  value: string;
  icon: React.ElementType;
  popular?: boolean;
}

const REDEEM_OPTIONS: RedeemOption[] = [
  // Flights
  { id: 'r1',  cat: 'Flights',     miles: 20_000,  value: '€2,800',  icon: Plane,    title: 'Short-Haul Charter',      desc: 'One-way private charter up to 2 hours (e.g. London → Paris).' },
  { id: 'r2',  cat: 'Flights',     miles: 50_000,  value: '€8,500',  icon: Plane,    title: 'Medium-Haul Charter',     desc: 'One-way charter up to 4 hours (e.g. London → Nice or Ibiza).', popular: true },
  { id: 'r3',  cat: 'Flights',     miles: 110_000, value: '€24,000', icon: Plane,    title: 'Transatlantic Charter',   desc: 'One-way ultra-long-range charter (e.g. London → New York).' },
  { id: 'r4',  cat: 'Flights',     miles: 5_000,   value: '€450',    icon: Zap,      title: 'Private Terminal Access', desc: 'FBO lounge + tarmac transfer at any of our 500+ partner airports.' },
  // Stays
  { id: 'r5',  cat: 'Stays',       miles: 8_000,   value: '€950',    icon: Hotel,    title: 'Partner Hotel Night',     desc: 'One night at any 5★ partner property in the AeroVoyage collection.' },
  { id: 'r6',  cat: 'Stays',       miles: 30_000,  value: '€4,800',  icon: Hotel,    title: 'Weekend Villa Stay',      desc: 'Two nights in a private villa — Côte d\'Azur, Tuscany or Mallorca.' },
  { id: 'r7',  cat: 'Stays',       miles: 75_000,  value: '€14,000', icon: Hotel,    title: 'Full-Week Private Villa', desc: 'Seven nights, private chef and butler included, at a curated estate.' },
  // Experiences
  { id: 'r8',  cat: 'Experiences', miles: 6_000,   value: '€750',    icon: Sparkles, title: 'Michelin Dining for Two', desc: 'Private table at a Michelin-starred restaurant — menu & wine pairing.' },
  { id: 'r9',  cat: 'Experiences', miles: 12_000,  value: '€1,800',  icon: Sparkles, title: 'Helicopter Transfer',     desc: 'Private helicopter transfer between any two points within 200 km.' },
  { id: 'r10', cat: 'Experiences', miles: 18_000,  value: '€3,200',  icon: Sparkles, title: 'Private Chef Evening',    desc: 'A Michelin-experienced chef at your villa or yacht for an evening.' },
  { id: 'r11', cat: 'Experiences', miles: 45_000,  value: '€7,500',  icon: Sparkles, title: 'Superyacht Day Charter',  desc: '8-hour superyacht for up to 12 guests. Crew & catering included.', popular: true },
  // Upgrades
  { id: 'r12', cat: 'Upgrades',    miles: 3_000,   value: '€400',    icon: Crown,    title: 'Priority Concierge',      desc: 'Jump the queue — your request handled within 30 minutes, guaranteed.' },
  { id: 'r13', cat: 'Upgrades',    miles: 15_000,  value: '—',       icon: Zap,      title: 'Aircraft Class Upgrade',  desc: 'Upgrade one confirmed booking by one aircraft category (e.g. Mid → Super-Mid).' },
  { id: 'r14', cat: 'Upgrades',    miles: 25_000,  value: '—',       icon: Crown,    title: 'Tier Fast-Track',         desc: 'Skip 25,000 qualifying miles towards your next membership tier.' },
  { id: 'r15', cat: 'Upgrades',    miles: 10_000,  value: '€1,200',  icon: Sparkles, title: 'In-Flight Catering Pkg',  desc: 'Taittinger Champagne, Beluga caviar and 5-course Michelin-catered menu.' },
];

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const locale = useLocale();
  const router = useRouter();
  const { user, logout, updateUser, addCard, removeCard } = useAuth();
  const prefix = locale === 'en' ? '' : `/${locale}`;

  const [tab, setTab] = useState<Tab>('overview');
  const [showAddCard, setShowAddCard] = useState(false);
  const [cardSaved, setCardSaved] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [redeemed, setRedeemed] = useState<string | null>(null);
  const [showBoardingPass, setShowBoardingPass] = useState(false);

  // Card form
  const [cardForm, setCardForm] = useState({ brand: 'visa' as SavedCard['brand'], last4: '', holder: '', expiry: '' });

  // Settings form
  const [settingsForm, setSettingsForm] = useState({ firstName: '', lastName: '', phone: '' });

  useEffect(() => {
    if (!user) router.push(`${prefix}/auth`);
    else setSettingsForm({ firstName: user.firstName, lastName: user.lastName, phone: user.phone ?? '' });
  }, [user, router, prefix]);

  if (!user) return null;

  const tierNext = TIER_MILESTONES[user.tier];
  const tierProgress = user.tier === 'prestige' ? 100 : Math.round((user.miles / tierNext) * 100);
  const milesUntilNext = user.tier === 'prestige' ? 0 : tierNext - user.miles;
  const tierColor = TIER_COLORS[user.tier];

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardForm.last4 || !cardForm.holder || !cardForm.expiry) return;
    addCard(cardForm);
    setCardForm({ brand: 'visa', last4: '', holder: '', expiry: '' });
    setShowAddCard(false);
    setCardSaved(true);
    setTimeout(() => setCardSaved(false), 3000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    router.push(`${prefix}/`);
  };

  const tabs: { key: Tab; icon: React.ElementType; label: string; badge?: number }[] = [
    { key: 'overview',       icon: TrendingUp, label: t('tab_overview')  },
    { key: 'bookings',       icon: Plane,      label: t('tab_bookings')  },
    { key: 'notifications',  icon: Bell,       label: 'Notifications', badge: 3 },
    { key: 'concierge',      icon: Headphones, label: 'Concierge'        },
    { key: 'redeem',         icon: Gift,       label: 'Redeem Miles'     },
    { key: 'cards',          icon: CreditCard, label: t('tab_cards')     },
    { key: 'settings',       icon: Settings,   label: t('tab_settings')  },
  ];

  // Upcoming confirmed flight
  const nextFlight = user.bookings.find(
    (b) => b.type === 'flight' && b.status === 'confirmed'
  );
  const daysUntil = nextFlight
    ? Math.ceil((new Date(nextFlight.date).getTime() - Date.now()) / 86_400_000)
    : null;

  return (
    <div className="min-h-screen bg-[#f5f3f3] pt-28 pb-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#9F7540] text-xs font-semibold tracking-widest uppercase mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('greeting')}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            {user.firstName} {user.lastName}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1 flex flex-col gap-4">
            {/* Miles card */}
            <div className="bg-[#1b1c1c] rounded-3xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#9F7540]/10 rounded-full -translate-y-10 translate-x-10" />
              <div className="relative z-10">
                <div className={cn('inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-4', tierColor.bg, tierColor.text)}>
                  {user.tier === 'prestige' ? <Crown size={11} /> : <Star size={11} />}
                  {t(`tier${user.tier.charAt(0).toUpperCase() + user.tier.slice(1)}` as 'tierVoyager')}
                </div>
                <p className="text-white/60 text-xs mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>{t('milesBalance')}</p>
                <p className="text-4xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  {user.miles.toLocaleString()}
                </p>
                {user.tier !== 'prestige' && (
                  <div>
                    <div className="h-1.5 bg-white/10 rounded-full mb-2">
                      <div className="h-full bg-[#9F7540] rounded-full transition-all" style={{ width: `${tierProgress}%` }} />
                    </div>
                    <p className="text-white/50 text-xs">
                      {milesUntilNext.toLocaleString()} {t('milesUntil')} {user.tier === 'voyager' ? t('tierElite') : t('tierPrestige')}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Nav tabs */}
            <nav className="bg-white rounded-3xl p-3 shadow-card border border-[#E8E3DA]">
              {tabs.map(({ key, icon: Icon, label, badge }) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={cn(
                    'flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-medium transition-all text-left',
                    tab === key ? 'bg-[#1b1c1c] text-white' : 'text-[#444748] hover:bg-[#f5f3f3]'
                  )}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Icon size={16} />
                  <span className="flex-1">{label}</span>
                  {badge && tab !== key && (
                    <span className="w-5 h-5 rounded-full bg-[#9F7540] text-white text-[10px] font-bold flex items-center justify-center">
                      {badge}
                    </span>
                  )}
                </button>
              ))}
              <div className="border-t border-[#E8E3DA] mt-2 pt-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all text-left"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <LogOut size={16} />
                  {t('logout')}
                </button>
              </div>
            </nav>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-3">

            {/* ── OVERVIEW ── */}
            {tab === 'overview' && (
              <div className="space-y-6">

                {/* ── Next Flight Banner ──────────────────────────────────── */}
                {nextFlight && (
                  <div className="relative rounded-3xl overflow-hidden bg-[#1b1c1c]">
                    {/* Background photo */}
                    <img
                      src="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1400&q=80"
                      alt="Destination"
                      className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    {/* Left gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Content */}
                    <div className="relative z-10 p-7 md:p-10">
                      {/* Top row */}
                      <div className="flex items-center justify-between mb-7">
                        <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2">
                          <Wind size={12} className="text-[#9F7540]" />
                          <span className="text-white/80 text-xs font-bold tracking-[0.18em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
                            Next Flight
                          </span>
                        </div>
                        <span className="flex items-center gap-1.5 bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                          Confirmed
                        </span>
                      </div>

                      {/* Route */}
                      <div className="flex items-center gap-4 md:gap-8 mb-7">
                        <div>
                          <p className="text-white/40 text-[10px] font-bold tracking-[0.18em] uppercase mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>From</p>
                          <p className="text-white text-5xl md:text-6xl font-bold leading-none tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
                            {nextFlight.from ? extractIATA(nextFlight.from) : '—'}
                          </p>
                          <p className="text-white/50 text-xs mt-1">{nextFlight.from ? extractCity(nextFlight.from) : ''}</p>
                        </div>

                        {/* Plane divider */}
                        <div className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
                          <div className="w-full flex items-center gap-2">
                            <div className="flex-1 h-px border-t border-dashed border-white/20" />
                            <Plane size={18} className="text-[#9F7540] shrink-0" />
                            <div className="flex-1 h-px border-t border-dashed border-white/20" />
                          </div>
                          {nextFlight.flightDuration && (
                            <span className="text-white/30 text-[10px] font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                              {nextFlight.flightDuration}
                            </span>
                          )}
                        </div>

                        <div className="text-right">
                          <p className="text-white/40 text-[10px] font-bold tracking-[0.18em] uppercase mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>To</p>
                          <p className="text-white text-5xl md:text-6xl font-bold leading-none tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
                            {nextFlight.to ? extractIATA(nextFlight.to) : '—'}
                          </p>
                          <p className="text-white/50 text-xs mt-1 text-right">{nextFlight.to ? extractCity(nextFlight.to) : ''}</p>
                        </div>
                      </div>

                      {/* Detail grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/10 pt-6 mb-6">
                        {[
                          { label: 'Date',      value: new Date(nextFlight.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), icon: Calendar },
                          { label: 'Departure', value: nextFlight.time ?? '—',            icon: Clock   },
                          { label: 'Aircraft',  value: nextFlight.aircraft ?? '—',         icon: Wind    },
                          { label: 'Tail No.',  value: nextFlight.tailNumber ?? '—',       icon: Plane   },
                        ].map(({ label, value, icon: Icon }) => (
                          <div key={label}>
                            <p className="text-white/35 text-[10px] font-bold tracking-[0.15em] uppercase mb-1.5 flex items-center gap-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                              <Icon size={10} /> {label}
                            </p>
                            <p className="text-white text-sm font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>{value}</p>
                          </div>
                        ))}
                      </div>

                      {/* Bottom row */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {nextFlight.passengers && (
                            <span className="flex items-center gap-1.5 text-white/50 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
                              <Users size={12} /> {nextFlight.passengers} passengers
                            </span>
                          )}
                          <button
                            onClick={() => setShowBoardingPass(true)}
                            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            <Download size={11} /> Boarding Pass
                          </button>
                        </div>
                        {daysUntil !== null && (
                          <div className="text-right">
                            <p className="text-[#efbe7d] font-bold text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                              {daysUntil > 0 ? `Departing in ${daysUntil} day${daysUntil === 1 ? '' : 's'}` : 'Departing today'}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Private Transfer Card ──────────────────────────────── */}
                {nextFlight?.transfer && (
                  <div className="bg-white rounded-3xl border border-[#E8E3DA] shadow-card overflow-hidden">
                    {/* Header strip */}
                    <div className="flex items-center justify-between px-7 py-4 border-b border-[#f5f3f3]">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-xl bg-[#9F7540]/10 flex items-center justify-center">
                          <Car size={13} className="text-[#9F7540]" />
                        </div>
                        <p
                          className="text-xs font-bold tracking-[0.18em] uppercase text-[#9F7540]"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          Private Transfer · Departure Day
                        </p>
                      </div>
                      <span className="bg-green-50 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Confirmed
                      </span>
                    </div>

                    <div className="px-7 py-6">
                      {/* Pickup time — large */}
                      <div className="flex items-end gap-4 mb-5">
                        <div>
                          <p
                            className="text-[10px] text-[#a0a0a0] font-bold uppercase tracking-widest mb-1.5"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            Your driver arrives at
                          </p>
                          <p
                            className="text-5xl font-bold text-[#1b1c1c] leading-none tracking-tight"
                            style={{ fontFamily: 'Manrope, sans-serif' }}
                          >
                            {nextFlight.transfer.time}
                          </p>
                        </div>
                        <p
                          className="text-sm text-[#747878] pb-1.5"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {new Date(nextFlight.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </p>
                      </div>

                      {/* Pickup address */}
                      <div className="flex items-start gap-3 mb-6 bg-[#f5f3f3] rounded-2xl p-4 border border-[#E8E3DA]">
                        <MapPin size={15} className="text-[#9F7540] shrink-0 mt-0.5" />
                        <div>
                          <p
                            className="text-[10px] text-[#a0a0a0] font-bold uppercase tracking-widest mb-0.5"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            Pickup Location
                          </p>
                          <p
                            className="text-sm font-semibold text-[#1b1c1c]"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            {nextFlight.transfer.address}
                          </p>
                          {nextFlight.transfer.notes && (
                            <p className="text-xs text-[#a0a0a0] mt-1 italic">{nextFlight.transfer.notes}</p>
                          )}
                        </div>
                      </div>

                      {/* Driver row */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {/* Driver initials avatar */}
                          <div className="w-12 h-12 rounded-full bg-[#1b1c1c] flex items-center justify-center shrink-0">
                            <span
                              className="text-white font-bold text-sm tracking-wide"
                              style={{ fontFamily: 'Manrope, sans-serif' }}
                            >
                              {nextFlight.transfer.driver.split(' ').map((n) => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p
                              className="font-bold text-[#1b1c1c] text-base"
                              style={{ fontFamily: 'Manrope, sans-serif' }}
                            >
                              {nextFlight.transfer.driver}
                            </p>
                            <p
                              className="text-xs text-[#747878]"
                              style={{ fontFamily: 'Inter, sans-serif' }}
                            >
                              {nextFlight.transfer.vehicle}
                              <span className="mx-2 text-[#E8E3DA]">·</span>
                              {nextFlight.transfer.licensePlate}
                            </p>
                          </div>
                        </div>

                        <a
                          href={`tel:${nextFlight.transfer.phone}`}
                          className="flex items-center gap-2 bg-[#1b1c1c] hover:bg-[#9F7540] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shrink-0"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          <Phone size={13} /> Contact Driver
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stat cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: t('milesBalance'), value: user.miles.toLocaleString(), icon: Star },
                    { label: t('totalFlights'), value: String(user.bookings.filter(b => b.type === 'flight').length), icon: Plane },
                    { label: t('totalSpend'), value: '€111,900', icon: TrendingUp },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="bg-white rounded-3xl p-6 shadow-card border border-[#E8E3DA]">
                      <div className="w-9 h-9 rounded-xl bg-[#9F7540]/10 flex items-center justify-center mb-3">
                        <Icon size={16} className="text-[#9F7540]" />
                      </div>
                      <p className="text-2xl font-bold text-[#1b1c1c] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
                      <p className="text-xs text-[#747878]" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                    </div>
                  ))}
                </div>

                {/* Active concierge preview */}
                {(user.conciergeRequests ?? []).length > 0 && (
                  <div
                    className="bg-white rounded-3xl p-7 shadow-card border border-[#E8E3DA] flex items-start justify-between gap-4 cursor-pointer hover:shadow-card-hover transition-all"
                    onClick={() => setTab('concierge')}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#9F7540]/10 flex items-center justify-center shrink-0">
                        <Headphones size={18} className="text-[#9F7540]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#9F7540] font-bold tracking-widest uppercase mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Active Concierge Request</p>
                        <p className="font-semibold text-[#1b1c1c] text-base" style={{ fontFamily: 'Manrope, sans-serif' }}>
                          {user.conciergeRequests[0].title}
                        </p>
                        <p className="text-xs text-[#747878] mt-1 line-clamp-1">{user.conciergeRequests[0].description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">In Progress</span>
                      <ChevronRight size={16} className="text-[#c4c7c7]" />
                    </div>
                  </div>
                )}

                {/* Recent bookings preview */}
                <div className="bg-white rounded-3xl p-8 shadow-card border border-[#E8E3DA]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{t('recentBookings')}</h3>
                    <button onClick={() => setTab('bookings')} className="flex items-center gap-1 text-sm text-[#9F7540] font-medium hover:gap-2 transition-all">
                      {t('tab_bookings')} <ChevronRight size={14} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {user.bookings.slice(0, 3).map((b) => (
                      <div key={b.id} className="flex items-center justify-between py-3 border-b border-[#f5f3f3] last:border-0">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-[#f5f3f3] flex items-center justify-center shrink-0">
                            {b.type === 'flight' ? <Plane size={16} className="text-[#9F7540]" /> : <MapPin size={16} className="text-[#9F7540]" />}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#1b1c1c]">{b.title}</p>
                            {b.from && <p className="text-xs text-[#747878]">{b.from} → {b.to}</p>}
                            <p className="text-xs text-[#c4c7c7]">{new Date(b.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-[#1b1c1c]">{b.price}</p>
                          <span className={cn(
                            'text-[10px] font-semibold px-2 py-0.5 rounded-full',
                            b.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                            b.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-[#efeded] text-[#747878]'
                          )}>
                            {t(`bookingStatus_${b.status}` as 'bookingStatus_confirmed')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Redeem CTA */}
                <Link href={`${prefix}/membership`} className="flex items-center justify-between bg-gradient-to-r from-[#1b1c1c] to-[#2d2c2c] rounded-3xl p-7 hover:-translate-y-0.5 transition-all duration-300 group">
                  <div>
                    <p className="text-[#9F7540] text-xs font-semibold tracking-widest uppercase mb-2">AeroMiles</p>
                    <h4 className="text-white text-xl font-bold" style={{ fontFamily: 'Manrope, sans-serif' }}>{t('redeem')}</h4>
                    <p className="text-white/50 text-sm mt-1">{user.miles.toLocaleString()} miles available</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#9F7540] flex items-center justify-center group-hover:bg-[#b8884a] transition-all">
                    <ChevronRight size={20} className="text-white" />
                  </div>
                </Link>
              </div>
            )}

            {/* ── NOTIFICATIONS ── */}
            {tab === 'notifications' && (() => {
              // Build notifications from real user data
              const confirmedFlight = user.bookings.find(b => b.type === 'flight' && b.status === 'confirmed');
              const completedFlights = user.bookings.filter(b => b.type === 'flight' && b.status === 'completed' && b.miles > 0);
              const activeRequest = (user.conciergeRequests ?? [])[0];

              type NType = 'flight' | 'miles' | 'concierge' | 'deal' | 'status' | 'transfer';
              interface Notif { id: string; type: NType; title: string; body: string; time: string; read: boolean; }

              const notifs: Notif[] = [
                ...(confirmedFlight?.transfer ? [{
                  id: 'n0', type: 'transfer' as NType,
                  title: `Transfer Confirmed · ${confirmedFlight.transfer.driver}`,
                  body: `Your ${confirmedFlight.transfer.vehicle} arrives at ${confirmedFlight.transfer.time} at ${confirmedFlight.transfer.address}.`,
                  time: 'Today', read: false,
                }] : []),
                ...(confirmedFlight ? [{
                  id: 'n1', type: 'flight' as NType,
                  title: `Flight Reminder · ${confirmedFlight.from ? confirmedFlight.from.split(' (')[0] : ''} → ${confirmedFlight.to ? confirmedFlight.to.split(' (')[0] : ''}`,
                  body: `Your ${confirmedFlight.aircraft ?? 'private charter'} departs ${new Date(confirmedFlight.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}${confirmedFlight.time ? ` at ${confirmedFlight.time}` : ''}. Private terminal check-in opens 2 hours before departure.`,
                  time: 'Today', read: false,
                }] : []),
                ...(activeRequest ? [{
                  id: 'n2', type: 'concierge' as NType,
                  title: `Concierge Update · ${activeRequest.title}`,
                  body: 'Your travel director has taken ownership of this request and will send a detailed confirmation by July 5.',
                  time: '2 days ago', read: false,
                }] : []),
                {
                  id: 'n3', type: 'deal' as NType,
                  title: 'Empty Leg Available · Cannes → London (LCY)',
                  body: 'July 10 departure · Challenger 350 · 2h 15m · €3,200 total. Only one booking available — expires in 18 hours.',
                  time: 'Today', read: false,
                },
                ...completedFlights.slice(0, 2).map((b, i) => ({
                  id: `n${4 + i}`, type: 'miles' as NType,
                  title: `AeroMiles Credited · +${b.miles.toLocaleString()} miles`,
                  body: `${b.miles.toLocaleString()} AeroMiles from your ${b.title} have been credited to your account.`,
                  time: new Date(b.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
                  read: true,
                })),
                {
                  id: 'n99', type: 'status' as NType,
                  title: 'Tier Progress Update',
                  body: `You are ${(TIER_MILESTONES[user.tier] - user.miles).toLocaleString()} miles from ${user.tier === 'voyager' ? 'Elite' : 'Prestige'} status. Your next charter will bring you significantly closer.`,
                  time: '5 days ago', read: true,
                },
              ];

              const iconMap: Record<NType, React.ElementType> = {
                flight: Plane, miles: Star, concierge: Headphones, deal: Zap, status: Crown, transfer: Car,
              };
              const colorMap: Record<NType, string> = {
                flight:   'bg-blue-50 text-blue-600',
                miles:    'bg-[#9F7540]/10 text-[#9F7540]',
                concierge:'bg-amber-50 text-amber-600',
                deal:     'bg-green-50 text-green-600',
                status:   'bg-[#1b1c1c]/8 text-[#1b1c1c]',
                transfer: 'bg-purple-50 text-purple-600',
              };
              const unreadCount = notifs.filter(n => !n.read).length;

              return (
                <div className="space-y-4">
                  <div className="bg-white rounded-3xl p-8 shadow-card border border-[#E8E3DA]">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-2xl font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>Notifications</h3>
                        {unreadCount > 0 && (
                          <p className="text-sm text-[#747878] mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {unreadCount} unread
                          </p>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button className="text-xs font-semibold text-[#9F7540] hover:underline" style={{ fontFamily: 'Inter, sans-serif' }}>
                          Mark all as read
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      {notifs.map((n) => {
                        const Icon = iconMap[n.type];
                        return (
                          <div
                            key={n.id}
                            className={cn(
                              'flex items-start gap-4 p-5 rounded-2xl border transition-all',
                              n.read
                                ? 'bg-white border-[#E8E3DA]'
                                : 'bg-[#fbf9f9] border-[#E8E3DA] shadow-sm'
                            )}
                          >
                            <div className={cn('w-10 h-10 rounded-2xl flex items-center justify-center shrink-0', colorMap[n.type])}>
                              <Icon size={16} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="font-semibold text-[#1b1c1c] text-sm truncate" style={{ fontFamily: 'Manrope, sans-serif' }}>
                                  {n.title}
                                </p>
                                {!n.read && (
                                  <span className="shrink-0 w-2 h-2 rounded-full bg-[#9F7540]" />
                                )}
                              </div>
                              <p className="text-xs text-[#747878] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                                {n.body}
                              </p>
                            </div>
                            <p className="text-[10px] text-[#c4c7c7] shrink-0 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                              {n.time}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ── BOOKINGS ── */}
            {tab === 'bookings' && (
              <div className="bg-white rounded-3xl p-8 shadow-card border border-[#E8E3DA]">
                <h3 className="text-2xl font-bold text-[#1b1c1c] mb-8" style={{ fontFamily: 'Manrope, sans-serif' }}>{t('tab_bookings')}</h3>
                {user.bookings.length === 0 ? (
                  <div className="text-center py-16">
                    <Plane size={40} className="mx-auto text-[#c4c7c7] mb-4" />
                    <p className="text-[#747878] mb-6">{t('noBookings')}</p>
                    <Link href={`${prefix}/flights`} className="inline-flex items-center gap-2 bg-[#1b1c1c] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#9F7540] transition-all">
                      {t('bookNow')} <Plane size={14} />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {user.bookings.map((b) => (
                      <div key={b.id} className="flex items-center gap-5 p-5 bg-[#f5f3f3] rounded-2xl border border-[#E8E3DA]">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0">
                          {b.type === 'flight' ? <Plane size={18} className="text-[#9F7540]" /> : <MapPin size={18} className="text-[#9F7540]" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-[#1b1c1c] text-base truncate">{b.title}</p>
                          {b.from && <p className="text-sm text-[#747878]">{b.from} → {b.to}</p>}
                          <div className="flex items-center gap-3 mt-1">
                            <span className="flex items-center gap-1 text-xs text-[#a0a0a0]"><Calendar size={10} />{new Date(b.date).toLocaleDateString()}</span>
                            {b.miles > 0 && <span className="text-xs text-[#9F7540] font-medium">+{b.miles.toLocaleString()} miles</span>}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-[#1b1c1c] mb-1">{b.price}</p>
                          <span className={cn(
                            'text-[10px] font-semibold px-2.5 py-1 rounded-full',
                            b.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                            b.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-[#efeded] text-[#747878]'
                          )}>
                            {t(`bookingStatus_${b.status}` as 'bookingStatus_confirmed')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── CARDS ── */}
            {tab === 'cards' && (
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-8 shadow-card border border-[#E8E3DA]">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{t('savedCards')}</h3>
                    <button
                      onClick={() => setShowAddCard(!showAddCard)}
                      className="flex items-center gap-2 bg-[#1b1c1c] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#9F7540] transition-all"
                    >
                      <Plus size={14} /> {t('addCard')}
                    </button>
                  </div>

                  {cardSaved && (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-100 text-green-700 text-sm font-medium px-4 py-3 rounded-2xl mb-6">
                      <Check size={14} /> {t('cardAdded')}
                    </div>
                  )}

                  {/* Add card form */}
                  {showAddCard && (
                    <form onSubmit={handleSaveCard} className="bg-[#f5f3f3] rounded-2xl p-6 mb-6 border border-[#E8E3DA]">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">Card Brand</label>
                          <div className="flex gap-2">
                            {(['visa', 'mastercard', 'amex'] as const).map((b) => (
                              <button
                                key={b} type="button" onClick={() => setCardForm(f => ({ ...f, brand: b }))}
                                className={cn('flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all', cardForm.brand === b ? 'bg-[#1b1c1c] text-white border-[#1b1c1c]' : 'bg-white text-[#747878] border-[#E8E3DA]')}
                              >
                                {b.toUpperCase()}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">Last 4 Digits</label>
                          <input
                            required maxLength={4} pattern="\d{4}" value={cardForm.last4}
                            onChange={e => setCardForm(f => ({ ...f, last4: e.target.value.replace(/\D/g, '') }))}
                            placeholder="4242"
                            className="bg-white rounded-xl px-4 py-3 text-sm border border-[#E8E3DA] focus:outline-none focus:ring-2 focus:ring-[#9F7540]"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('cardHolder')}</label>
                          <input
                            required value={cardForm.holder} onChange={e => setCardForm(f => ({ ...f, holder: e.target.value }))}
                            placeholder="Alessandro Ferrari"
                            className="bg-white rounded-xl px-4 py-3 text-sm border border-[#E8E3DA] focus:outline-none focus:ring-2 focus:ring-[#9F7540]"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('expiry')}</label>
                          <input
                            required value={cardForm.expiry} onChange={e => setCardForm(f => ({ ...f, expiry: e.target.value }))}
                            placeholder="MM/YY" maxLength={5}
                            className="bg-white rounded-xl px-4 py-3 text-sm border border-[#E8E3DA] focus:outline-none focus:ring-2 focus:ring-[#9F7540]"
                          />
                        </div>
                      </div>
                      <div className="flex gap-3 justify-end">
                        <button type="button" onClick={() => setShowAddCard(false)} className="px-5 py-2.5 rounded-full text-sm text-[#747878] border border-[#E8E3DA] hover:bg-white transition-all">
                          Cancel
                        </button>
                        <button type="submit" className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#1b1c1c] text-white hover:bg-[#9F7540] transition-all">
                          {t('saveCard')}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Saved cards */}
                  {user.cards.length === 0 && !showAddCard ? (
                    <div className="text-center py-12">
                      <CreditCard size={36} className="mx-auto text-[#c4c7c7] mb-3" />
                      <p className="text-[#747878] text-sm">{t('addCard')} to get started.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {user.cards.map((card) => (
                        <div key={card.id} className="relative bg-gradient-to-br from-[#1b1c1c] to-[#2d2c2c] rounded-2xl p-5 text-white overflow-hidden group">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-6 translate-x-6" />
                          <div className="flex items-start justify-between mb-6">
                            <CardBrandIcon brand={card.brand} />
                            <button
                              onClick={() => removeCard(card.id)}
                              className="opacity-0 group-hover:opacity-100 text-white/50 hover:text-red-400 transition-all"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <p className="text-white/50 text-xs mb-1 tracking-widest">•••• •••• •••• {card.last4}</p>
                          <div className="flex items-end justify-between">
                            <div>
                              <p className="text-white/50 text-[10px] uppercase tracking-widest mb-0.5">Cardholder</p>
                              <p className="text-sm font-semibold">{card.holder}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-white/50 text-[10px] uppercase tracking-widest mb-0.5">Expires</p>
                              <p className="text-sm font-semibold">{card.expiry}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ── REDEEM ── */}
            {tab === 'redeem' && (
              <div className="space-y-8">
                {/* Miles balance bar */}
                  <div className="bg-[#1b1c1c] rounded-3xl p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#9F7540]/10 rounded-full -translate-y-20 translate-x-20 pointer-events-none" />
                    <div className="relative z-10">
                      <p className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Available to Redeem</p>
                      <p className="text-white text-4xl font-bold tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
                        {user.miles.toLocaleString()} <span className="text-[#9F7540] text-2xl">miles</span>
                      </p>
                    </div>
                    <div className="relative z-10 flex flex-wrap gap-2">
                      {[5_000, 20_000, 50_000, 110_000].map((threshold) => (
                        <div key={threshold} className={cn(
                          'flex flex-col items-center px-4 py-2.5 rounded-2xl border text-center',
                          user.miles >= threshold
                            ? 'bg-[#9F7540]/20 border-[#9F7540]/30 text-[#efbe7d]'
                            : 'bg-white/5 border-white/10 text-white/30'
                        )}>
                          <p className="text-xs font-bold" style={{ fontFamily: 'Manrope, sans-serif' }}>{threshold.toLocaleString()}</p>
                          <p className="text-[9px] tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>miles</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Success toast */}
                  {redeemed && (
                    <div className="flex items-center gap-3 bg-green-50 border border-green-100 text-green-700 px-5 py-4 rounded-2xl">
                      <Check size={16} />
                      <span className="text-sm font-semibold">Redemption submitted! Your travel director will confirm within 2 hours.</span>
                      <button onClick={() => setRedeemed(null)} className="ml-auto text-green-500 hover:text-green-700"><X size={14} /></button>
                    </div>
                  )}

                  {/* Category sections */}
                  {(['Flights', 'Stays', 'Experiences', 'Upgrades'] as const).map((cat) => {
                    const options = REDEEM_OPTIONS.filter((o) => o.cat === cat);
                    const catIcons: Record<string, React.ElementType> = {
                      Flights: Plane, Stays: Hotel, Experiences: Sparkles, Upgrades: Crown,
                    };
                    const CatIcon = catIcons[cat];
                    return (
                      <div key={cat}>
                        {/* Category heading */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-8 h-8 rounded-xl bg-[#9F7540]/10 flex items-center justify-center">
                            <CatIcon size={15} className="text-[#9F7540]" />
                          </div>
                          <h4 className="text-[#1b1c1c] font-bold text-lg" style={{ fontFamily: 'Manrope, sans-serif' }}>{cat}</h4>
                        </div>

                        {/* Cards grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {options.map((opt) => {
                            const canAfford = user.miles >= opt.miles;
                            const Icon = opt.icon;
                            return (
                              <div
                                key={opt.id}
                                className={cn(
                                  'relative rounded-3xl border p-6 flex flex-col gap-3 transition-all',
                                  canAfford
                                    ? 'bg-white border-[#E8E3DA] shadow-card hover:shadow-card-hover hover:-translate-y-0.5'
                                    : 'bg-[#f5f3f3] border-[#E8E3DA] opacity-60'
                                )}
                              >
                                {/* Popular badge */}
                                {opt.popular && canAfford && (
                                  <span className="absolute top-4 right-4 bg-[#9F7540] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
                                    Popular
                                  </span>
                                )}

                                {/* Lock badge */}
                                {!canAfford && (
                                  <span className="absolute top-4 right-4 flex items-center gap-1 bg-[#efeded] text-[#747878] text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
                                    <Lock size={8} /> Locked
                                  </span>
                                )}

                                {/* Icon + title */}
                                <div className="flex items-start gap-3">
                                  <div className={cn(
                                    'w-10 h-10 rounded-2xl flex items-center justify-center shrink-0',
                                    canAfford ? 'bg-[#9F7540]/10' : 'bg-[#efeded]'
                                  )}>
                                    <Icon size={16} className={canAfford ? 'text-[#9F7540]' : 'text-[#c4c7c7]'} />
                                  </div>
                                  <div>
                                    <p className="font-bold text-[#1b1c1c] text-base leading-snug" style={{ fontFamily: 'Manrope, sans-serif' }}>{opt.title}</p>
                                    <p className="text-xs text-[#747878] mt-0.5 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{opt.desc}</p>
                                  </div>
                                </div>

                                {/* Miles + value + CTA */}
                                <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#f5f3f3]">
                                  <div>
                                    <p className="text-lg font-bold text-[#1b1c1c] leading-none" style={{ fontFamily: 'Manrope, sans-serif' }}>
                                      {opt.miles.toLocaleString()} <span className="text-[#9F7540] text-sm font-semibold">miles</span>
                                    </p>
                                    {opt.value !== '—' && (
                                      <p className="text-xs text-[#a0a0a0] mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                                        Cash value {opt.value}
                                      </p>
                                    )}
                                  </div>
                                  <button
                                    disabled={!canAfford}
                                    onClick={() => setRedeemed(opt.id)}
                                    className={cn(
                                      'flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold transition-all',
                                      canAfford
                                        ? 'bg-[#1b1c1c] text-white hover:bg-[#9F7540]'
                                        : 'bg-[#efeded] text-[#c4c7c7] cursor-not-allowed'
                                    )}
                                    style={{ fontFamily: 'Inter, sans-serif' }}
                                  >
                                    {canAfford ? (
                                      <>Redeem <ArrowRight size={13} /></>
                                    ) : (
                                      <><Lock size={11} /> {(opt.miles - user.miles).toLocaleString()} more</>
                                    )}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            {/* ── CONCIERGE ── */}
            {tab === 'concierge' && (
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-8 shadow-card border border-[#E8E3DA]">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>Concierge Requests</h3>
                      <p className="text-sm text-[#747878] mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>Your personal travel director is on call 24/7.</p>
                    </div>
                    <Link
                      href={`${prefix}/concierge`}
                      className="flex items-center gap-2 bg-[#1b1c1c] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#9F7540] transition-all"
                    >
                      <Plus size={14} /> New Request
                    </Link>
                  </div>

                  {(user.conciergeRequests ?? []).length === 0 ? (
                    <div className="text-center py-16">
                      <Headphones size={40} className="mx-auto text-[#c4c7c7] mb-4" />
                      <p className="text-[#747878] mb-2 font-medium">No concierge requests yet.</p>
                      <p className="text-sm text-[#c4c7c7] mb-6">Submit a request and your travel director will respond within 2 hours.</p>
                      <Link href={`${prefix}/concierge`} className="inline-flex items-center gap-2 bg-[#9F7540] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#8a6535] transition-all">
                        Submit First Request <ArrowRight size={14} />
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {(user.conciergeRequests ?? []).map((req) => {
                        const stepIndex = CONCIERGE_ORDER.indexOf(req.status);
                        return (
                          <div key={req.id} className="bg-[#f5f3f3] rounded-2xl p-6 border border-[#E8E3DA]">
                            {/* Header */}
                            <div className="flex items-start justify-between gap-4 mb-5">
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="bg-[#9F7540]/10 text-[#9F7540] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
                                    {req.category}
                                  </span>
                                </div>
                                <h4 className="font-bold text-[#1b1c1c] text-lg" style={{ fontFamily: 'Manrope, sans-serif' }}>{req.title}</h4>
                                <p className="text-xs text-[#a0a0a0] mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                                  Submitted {new Date(req.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </p>
                              </div>
                              <span className={cn(
                                'text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wide shrink-0',
                                req.status === 'completed'   ? 'bg-green-50 text-green-700'  :
                                req.status === 'in_progress' ? 'bg-amber-50 text-amber-700'  :
                                req.status === 'review'      ? 'bg-blue-50 text-blue-700'    :
                                'bg-[#efeded] text-[#747878]'
                              )}>
                                {req.status === 'in_progress' ? 'In Progress' : req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                              </span>
                            </div>

                            {/* Status timeline */}
                            <div className="flex items-center gap-0 mb-5">
                              {CONCIERGE_STEPS.map((step, i) => {
                                const done    = i <= stepIndex;
                                const current = i === stepIndex;
                                return (
                                  <div key={step.key} className="flex items-center flex-1 last:flex-none">
                                    <div className="flex flex-col items-center gap-1.5">
                                      <div className={cn(
                                        'w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all',
                                        done
                                          ? current
                                            ? 'bg-[#9F7540] border-[#9F7540]'
                                            : 'bg-[#9F7540] border-[#9F7540]'
                                          : 'bg-white border-[#E8E3DA]'
                                      )}>
                                        {done && !current && <Check size={12} className="text-white" />}
                                        {current && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
                                        {!done && <span className="text-[10px] text-[#c4c7c7] font-bold">{i + 1}</span>}
                                      </div>
                                      <span className={cn(
                                        'text-[9px] font-bold uppercase tracking-wide whitespace-nowrap',
                                        done ? 'text-[#9F7540]' : 'text-[#c4c7c7]'
                                      )} style={{ fontFamily: 'Inter, sans-serif' }}>
                                        {step.label}
                                      </span>
                                    </div>
                                    {i < CONCIERGE_STEPS.length - 1 && (
                                      <div className={cn('flex-1 h-0.5 mx-2 mb-5', i < stepIndex ? 'bg-[#9F7540]' : 'bg-[#E8E3DA]')} />
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            {/* Description */}
                            <div className="bg-white rounded-xl p-4 border border-[#E8E3DA]">
                              <p className="text-sm text-[#444748] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                                {req.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ── SETTINGS ── */}
            {tab === 'settings' && (
              <div className="space-y-6">
                <form onSubmit={handleSaveSettings} className="bg-white rounded-3xl p-8 shadow-card border border-[#E8E3DA]">
                  <h3 className="text-2xl font-bold text-[#1b1c1c] mb-8" style={{ fontFamily: 'Manrope, sans-serif' }}>{t('personalInfo')}</h3>
                  {settingsSaved && (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-100 text-green-700 text-sm font-medium px-4 py-3 rounded-2xl mb-6">
                      <Check size={14} /> Changes saved.
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { key: 'firstName', label: t('firstName'), val: settingsForm.firstName },
                      { key: 'lastName', label: t('lastName'), val: settingsForm.lastName },
                    ].map(({ key, label, val }) => (
                      <div key={key} className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{label}</label>
                        <input
                          value={val} onChange={(e) => setSettingsForm(f => ({ ...f, [key]: e.target.value }))}
                          className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all border border-[#E8E3DA]"
                        />
                      </div>
                    ))}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('email')}</label>
                      <input value={user.email} disabled className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#747878] border border-[#E8E3DA] opacity-60 cursor-not-allowed" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-[#747878]">{t('phone')}</label>
                      <input
                        value={settingsForm.phone} onChange={(e) => setSettingsForm(f => ({ ...f, phone: e.target.value }))}
                        placeholder="+44 7700 900 000"
                        className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all border border-[#E8E3DA]"
                      />
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <button type="submit" className="flex items-center gap-2 bg-[#1b1c1c] text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#9F7540] transition-all duration-300">
                      <Check size={14} /> {t('saveChanges')}
                    </button>
                  </div>
                </form>

                {/* Danger zone */}
                <div className="bg-white rounded-3xl p-8 shadow-card border border-red-100">
                  <h4 className="text-lg font-bold text-[#1b1c1c] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>{t('logout')}</h4>
                  <p className="text-sm text-[#747878] mb-5">{t('deleteWarning')}</p>
                  <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 border border-red-200 px-6 py-3 rounded-full text-sm font-semibold hover:bg-red-50 transition-all">
                    <LogOut size={14} /> {t('logout')}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Boarding pass modal */}
      {showBoardingPass && nextFlight && (
        <BoardingPassModal
          booking={nextFlight}
          user={user}
          onClose={() => setShowBoardingPass(false)}
        />
      )}
    </div>
  );
}
