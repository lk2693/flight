import Link from 'next/link';
import { ArrowRight, Plane, Star, Shield, Clock, Building2, Car, UtensilsCrossed, CalendarCheck, Gem, HeadphonesIcon } from 'lucide-react';
import FlightSearchBar from '@/components/FlightSearchBar';
import { getTranslations } from 'next-intl/server';

export default async function HomePage() {
  const t = await getTranslations('home');
  const tExp = await getTranslations('experiences');
  const tFleet = await getTranslations('fleet');
  const tNav = await getTranslations('nav');
  const tC = await getTranslations('conciergeUsp');

  const experiences = [
    {
      label: tExp('accommodation'),
      title: t('expCard1Title'),
      cta: tExp('exploreEstate'),
      href: '/stays',
      bg: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      span: 'col-span-2 row-span-2',
    },
    {
      label: t('expCard2Label'),
      title: tExp('safaris'),
      cta: tExp('discover'),
      href: '/experiences',
      bg: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80',
      span: 'col-span-1 row-span-1',
    },
    {
      label: tNav('events'),
      title: tExp('vipEvents'),
      cta: tExp('viewAll'),
      href: '/events',
      bg: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
      span: 'col-span-1 row-span-1',
    },
  ];

  const fleet = [
    { size: t('fleetMidSize'), name: 'Citation Latitude', pax: 'Up to 9 Passengers', range: '2,700 nm', price: '$4,800 / hr' },
    { size: t('fleetLarge'), name: 'Gulfstream G650', pax: 'Up to 14 Passengers', range: '7,000 nm', price: '$12,500 / hr' },
    { size: t('fleetUltra'), name: 'Global 7500', pax: 'Up to 16 Passengers', range: '7,700 nm', price: '$16,000 / hr' },
  ];

  const trustBadges = [
    { icon: Shield, label: t('trustVettedLabel'), desc: t('trustVettedDesc') },
    { icon: Clock, label: t('trustGuaranteeLabel'), desc: t('trustGuaranteeDesc') },
    { icon: Star, label: t('trustServiceLabel'), desc: t('trustServiceDesc') },
    { icon: Plane, label: t('trustFleetLabel'), desc: t('trustFleetDesc') },
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* BG image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1800&q=85"
            alt="Private jet on runway at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
        </div>

        {/* Hero text */}
        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 md:px-16 pb-16 pt-40">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
            <span className="text-white/90 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>{t('badge')}</span>
          </div>

          <h1
            className="text-white text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6 max-w-3xl"
            style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}
          >
            {t('headline')}
          </h1>
          <p className="text-white/75 text-lg max-w-lg mb-10" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('subline')}
          </p>

          {/* Search bar */}
          <FlightSearchBar />
        </div>
      </section>

      {/* ── CURATED EXPERIENCES ── */}
      <section className="py-28 max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
          <span className="text-[#9F7540] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>{t('sectionBadge')}</span>
        </div>
        <h2
          className="text-4xl md:text-5xl font-bold text-[#1b1c1c] mb-12 max-w-md"
          style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.01em' }}
        >
          {t('sectionHeadline')}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[220px] md:auto-rows-[260px] gap-4">
          {experiences.map((exp) => (
            <Link
              key={exp.title}
              href={exp.href}
              className={`relative overflow-hidden rounded-3xl group ${exp.span}`}
            >
              <img
                src={exp.bg}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>{exp.label}</p>
                <h3 className="text-white text-2xl font-bold mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>{exp.title}</h3>
                <span className="flex items-center gap-1.5 text-[#efbe7d] text-sm font-medium group-hover:gap-3 transition-all">
                  {exp.cta} <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section className="py-16 bg-[#f5f3f3]">
        <div className="max-w-[860px] mx-auto px-6 text-center">
          <p
            className="text-2xl md:text-3xl font-medium text-[#1b1c1c] leading-relaxed"
            style={{ fontFamily: 'Manrope, sans-serif', fontStyle: 'italic' }}
          >
            {t('quote')}
          </p>
        </div>
      </section>

      {/* ── FLEET ── */}
      <section className="py-28 max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="flex items-end justify-between mb-12">
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1b1c1c]"
            style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.01em' }}
          >
            {t('fleetHeadline')}
          </h2>
          <Link href="/flights" className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#9F7540] hover:gap-4 transition-all">
            {t('seeAll')} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {fleet.map((plane) => (
            <div key={plane.name} className="bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 border border-[#E8E3DA]">
              <p className="text-[11px] font-semibold tracking-widest uppercase text-[#9F7540] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>{plane.size}</p>
              <h3 className="text-2xl font-bold text-[#1b1c1c] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>{plane.name}</h3>
              <p className="text-sm text-[#747878] mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>{plane.pax}</p>
              <div className="flex items-center justify-between border-t border-[#E8E3DA] pt-5 mt-auto">
                <div>
                  <p className="text-xs text-[#747878] mb-1">{tFleet('range')}</p>
                  <p className="font-semibold text-[#1b1c1c] text-sm">{plane.range}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#747878] mb-1">{tFleet('from')}</p>
                  <p className="font-bold text-[#1b1c1c] text-lg" style={{ fontFamily: 'Manrope, sans-serif' }}>{plane.price}</p>
                </div>
              </div>
              <Link
                href="/flights"
                className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#1b1c1c] text-white text-sm font-semibold hover:bg-[#9F7540] transition-all duration-300"
              >
                {t('requestInstant')} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRUST BADGES ── */}
      <section className="py-20 bg-[#1b1c1c]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {trustBadges.map((b) => (
              <div key={b.label} className="flex flex-col items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#9F7540]/20 flex items-center justify-center">
                  <b.icon size={20} className="text-[#efbe7d]" />
                </div>
                <p className="text-white font-semibold text-base" style={{ fontFamily: 'Manrope, sans-serif' }}>{b.label}</p>
                <p className="text-[#a0a0a0] text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONCIERGE USP ── */}
      <section className="py-28 max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
              <span className="text-[#9F7540] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>{tC('badge')}</span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#1b1c1c]"
              style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.01em' }}
            >
              {tC('headline')}
            </h2>
          </div>
          <p className="text-[#747878] text-base max-w-sm" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}>
            {tC('sub')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {([
            { Icon: Plane,           labelKey: 'charterLabel',  descKey: 'charterDesc'  },
            { Icon: Building2,       labelKey: 'hotelsLabel',   descKey: 'hotelsDesc'   },
            { Icon: Car,             labelKey: 'transferLabel', descKey: 'transferDesc' },
            { Icon: UtensilsCrossed, labelKey: 'diningLabel',   descKey: 'diningDesc'   },
            { Icon: CalendarCheck,   labelKey: 'eventsLabel',   descKey: 'eventsDesc'   },
            { Icon: Gem,             labelKey: 'bespokeLabel',  descKey: 'bespokeDesc'  },
          ] as const).map(({ Icon, labelKey, descKey }) => (
            <div
              key={labelKey}
              className="bg-white rounded-3xl p-6 border border-[#E8E3DA] shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-2xl bg-[#9F7540]/10 flex items-center justify-center mb-4">
                <Icon size={16} className="text-[#9F7540]" />
              </div>
              <p className="text-[#1b1c1c] font-semibold text-base mb-1.5" style={{ fontFamily: 'Manrope, sans-serif' }}>{tC(labelKey)}</p>
              <p className="text-[#747878] text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{tC(descKey)}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/concierge"
            className="inline-flex items-center gap-2 bg-[#1b1c1c] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#9F7540] transition-all duration-300 text-sm"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {tC('cta')} <ArrowRight size={14} />
          </Link>
          <Link
            href="/concierge"
            className="text-sm font-medium text-[#9F7540] hover:underline underline-offset-4"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {tC('ctaSecondary')}
          </Link>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-28 max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="bg-[#1b1c1c] rounded-[44px] overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-10 px-10 md:px-16 py-16">
          <div className="absolute inset-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=1200&q=80" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-lg">
            <p className="text-[#9F7540] text-xs font-semibold tracking-widest uppercase mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>{t('membershipBadge')}</p>
            <h2 className="text-white text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.01em' }}>
              {t('membershipHeadline')}
            </h2>
            <p className="text-white/60 text-base" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t('membershipSub')}
            </p>
          </div>
          <div className="relative z-10 flex flex-col gap-4 shrink-0">
            <Link href="/membership" className="bg-[#9F7540] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#b8884a] transition-all text-center whitespace-nowrap">
              {t('joinElite')}
            </Link>
            <Link href="/membership" className="border border-white/20 text-white/70 font-medium px-8 py-4 rounded-full hover:bg-white/5 transition-all text-center whitespace-nowrap text-sm">
              {t('viewMiles')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
