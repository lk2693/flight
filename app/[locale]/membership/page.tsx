import Link from 'next/link';
import { Check, ArrowRight, Plane, Star, Gift, Shield, Crown } from 'lucide-react';

const tiers = [
  {
    name: 'Voyager',
    icon: Plane,
    color: '#747878',
    miles: '0 – 49,999',
    price: 'Free',
    perks: [
      'Earn 1 mile per €1 spent',
      'Priority customer support',
      'Exclusive member rates',
      'Monthly newsletter & insights',
    ],
    cta: 'Join Free',
  },
  {
    name: 'Elite',
    icon: Star,
    color: '#9F7540',
    miles: '50,000 – 199,999',
    price: '50,000 miles / year',
    highlight: true,
    perks: [
      'Earn 1.5× miles on all bookings',
      'Dedicated concierge manager',
      'Free lounge access worldwide',
      'Priority boarding & transfers',
      'Birthday experience gift',
    ],
    cta: 'Upgrade to Elite',
  },
  {
    name: 'Prestige',
    icon: Crown,
    color: '#1b1c1c',
    miles: '200,000+',
    price: '200,000 miles / year',
    perks: [
      'Earn 2× miles on all bookings',
      'Personal concierge on call 24/7',
      'Unlimited lounge access',
      'Free ground transfers',
      'Annual mystery experience gift',
      'Invitation to exclusive events',
    ],
    cta: 'Apply for Prestige',
  },
];

const howItWorks = [
  { step: '01', title: 'Book & Fly', desc: 'Earn miles on every flight, stay, experience, or event booked through AeroVoyage.' },
  { step: '02', title: 'Accumulate', desc: 'Track your miles in real time. Tier upgrades are automatic when you reach milestones.' },
  { step: '03', title: 'Redeem', desc: 'Redeem miles for flight upgrades, free nights, exclusive events, or cash credit.' },
];

const redeemOptions = [
  { icon: Plane, label: 'Flight Upgrades', desc: 'Upgrade any charter to a larger aircraft class using miles.' },
  { icon: Gift, label: 'Exclusive Gifts', desc: 'Redeem for bespoke gifts: fine watches, art pieces, and more.' },
  { icon: Star, label: 'Free Nights', desc: 'One night in any of our partner estates — on us.' },
  { icon: Shield, label: 'Event Access', desc: 'VIP entry to Paddock Clubs, galas, and fashion weeks.' },
];

export default function MembershipPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative pt-32 pb-24 bg-[#1b1c1c] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(159,117,64,0.2)_0%,_transparent_60%)]" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 text-center">
          <div className="inline-flex items-center gap-2 bg-[#9F7540]/20 border border-[#9F7540]/30 rounded-full px-4 py-1.5 mb-6">
            <Crown size={12} className="text-[#efbe7d]" />
            <span className="text-[#efbe7d] text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>AeroVoyage Elite</span>
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-5" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            Earn Miles.<br />Fly Further.
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Every booking earns you AeroMiles. Redeem for upgrades, experiences, and exclusive privileges.
          </p>
        </div>
      </div>

      {/* Tier cards */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-3xl p-8 border transition-all duration-300 ${
                tier.highlight
                  ? 'bg-[#1b1c1c] border-[#9F7540] shadow-[0_0_60px_rgba(159,117,64,0.15)]'
                  : 'bg-white border-[#E8E3DA] shadow-card hover:shadow-card-hover'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#9F7540] text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-wider">MOST POPULAR</span>
                </div>
              )}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${tier.highlight ? 'bg-[#9F7540]/20' : 'bg-[#efeded]'}`}>
                <tier.icon size={22} style={{ color: tier.color }} />
              </div>
              <h3 className={`text-2xl font-bold mb-1 ${tier.highlight ? 'text-white' : 'text-[#1b1c1c]'}`} style={{ fontFamily: 'Manrope, sans-serif' }}>{tier.name}</h3>
              <p className={`text-sm mb-1 ${tier.highlight ? 'text-[#9F7540]' : 'text-[#747878]'}`} style={{ fontFamily: 'Inter, sans-serif' }}>{tier.miles} miles</p>
              <p className={`text-xs mb-7 ${tier.highlight ? 'text-white/40' : 'text-[#c4c7c7]'}`} style={{ fontFamily: 'Inter, sans-serif' }}>{tier.price}</p>
              <ul className="space-y-3 mb-8">
                {tier.perks.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check size={14} className={`mt-0.5 shrink-0 ${tier.highlight ? 'text-[#9F7540]' : 'text-[#9F7540]'}`} />
                    <span className={`text-sm ${tier.highlight ? 'text-white/80' : 'text-[#444748]'}`} style={{ fontFamily: 'Inter, sans-serif' }}>{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/concierge"
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  tier.highlight
                    ? 'bg-[#9F7540] text-white hover:bg-[#b8884a]'
                    : 'bg-[#1b1c1c] text-white hover:bg-[#9F7540]'
                }`}
              >
                {tier.cta} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="bg-[#f5f3f3] py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          <h2 className="text-4xl font-bold text-[#1b1c1c] mb-12 text-center" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.01em' }}>How It Works.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((h) => (
              <div key={h.step} className="text-center">
                <p className="text-6xl font-bold text-[#E8E3DA] mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>{h.step}</p>
                <h3 className="text-xl font-bold text-[#1b1c1c] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>{h.title}</h3>
                <p className="text-[#747878] text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Redeem options */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-20">
        <h2 className="text-4xl font-bold text-[#1b1c1c] mb-3" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.01em' }}>What You Can Redeem.</h2>
        <p className="text-[#747878] mb-12 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>AeroMiles convert into real, tangible rewards.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {redeemOptions.map((opt) => (
            <div key={opt.label} className="bg-white rounded-3xl p-6 shadow-card border border-[#E8E3DA] hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
              <div className="w-11 h-11 rounded-2xl bg-[#9F7540]/10 flex items-center justify-center mb-4">
                <opt.icon size={20} className="text-[#9F7540]" />
              </div>
              <h4 className="text-base font-bold text-[#1b1c1c] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>{opt.label}</h4>
              <p className="text-sm text-[#747878]" style={{ fontFamily: 'Inter, sans-serif' }}>{opt.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
