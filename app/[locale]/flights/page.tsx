'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Filter, Star, Plane, Clock, Users } from 'lucide-react';
import { useLocale } from 'next-intl';

const jets = [
  {
    category: 'Light Jet',
    name: 'Phenom 300E',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    pax: 6, speed: '518 mph', range: '1,971 nm', price: '$2,800',
    amenities: ['Wi-Fi', 'Leather Seats', 'Catering'],
    rating: 4.9,
  },
  {
    category: 'Mid-Size Jet',
    name: 'Citation Latitude',
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&q=80',
    pax: 9, speed: '539 mph', range: '2,700 nm', price: '$4,800',
    amenities: ['Wi-Fi', 'Stand-Up Cabin', 'Full Catering', 'Sleeping Berths'],
    rating: 4.95,
  },
  {
    category: 'Large Jet',
    name: 'Challenger 650',
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800&q=80',
    pax: 12, speed: '541 mph', range: '4,000 nm', price: '$8,500',
    amenities: ['Wi-Fi', 'Private Suite', 'Full Kitchen', 'Entertainment System'],
    rating: 4.97,
  },
  {
    category: 'Ultra Long Range',
    name: 'Gulfstream G650',
    image: 'https://images.unsplash.com/photo-1583202690264-5e27af51f9c5?w=800&q=80',
    pax: 14, speed: '610 mph', range: '7,000 nm', price: '$12,500',
    amenities: ['Wi-Fi', '4 Living Areas', 'Private Bedroom', 'Master Bath'],
    rating: 5.0,
  },
  {
    category: 'Ultra Long Range',
    name: 'Global 7500',
    image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&q=80',
    pax: 16, speed: '590 mph', range: '7,700 nm', price: '$16,000',
    amenities: ['Wi-Fi', 'Master Suite', 'Grand Foyer', 'Full Chef Kitchen'],
    rating: 5.0,
  },
  {
    category: 'VIP Airliner',
    name: 'Boeing BBJ',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80',
    pax: 40, speed: '600 mph', range: '10,000 nm', price: 'By request',
    amenities: ['Full Bedroom', 'Conference Room', 'Dining Room', 'Shower'],
    rating: 5.0,
  },
];

const categories = ['All', 'Light Jet', 'Mid-Size Jet', 'Large Jet', 'Ultra Long Range', 'VIP Airliner'];

function FlightsContent() {
  const searchParams = useSearchParams();
  const from     = searchParams.get('from')  || 'London (LHR)';
  const to       = searchParams.get('to')    || 'Nice (NCE)';
  const date     = searchParams.get('date')  || '';
  const pax      = searchParams.get('pax')   || '2';
  const locale   = useLocale();
  const prefix   = locale === 'de' ? '' : `/${locale}`;
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? jets : jets.filter((j) => j.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <div className="relative min-h-[52vh] flex items-end overflow-hidden">
        <video
          src="/flight.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-16 pt-32 pb-14">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-5">
            <Plane size={12} className="text-[#efbe7d]" />
            <span className="text-white/80 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>Private Charter</span>
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-3" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            Verfügbare Flugzeuge
          </h1>
          <p className="text-white/60 text-base" style={{ fontFamily: 'Inter, sans-serif' }}>
            {from} → {to}
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-12">
        {/* Filter pills */}
        <div className="flex items-center gap-3 overflow-x-auto scrollbar-hidden pb-2 mb-10">
          <Filter size={16} className="text-[#747878] shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? 'bg-[#1b1c1c] text-white border-[#1b1c1c]'
                  : 'bg-white text-[#444748] border-[#E8E3DA] hover:border-[#1b1c1c]'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((jet) => (
            <div
              key={jet.name}
              className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 border border-[#E8E3DA] group"
            >
              <div className="relative h-52 overflow-hidden">
                <img src={jet.image} alt={jet.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-widest" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {jet.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2.5 py-1">
                  <Star size={10} className="text-[#efbe7d] fill-[#efbe7d]" />
                  <span className="text-white text-xs font-semibold">{jet.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1b1c1c] mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>{jet.name}</h3>
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-[#f5f3f3] rounded-2xl p-3 text-center">
                    <Users size={14} className="mx-auto text-[#9F7540] mb-1" />
                    <p className="text-xs text-[#747878]">Passengers</p>
                    <p className="text-sm font-semibold text-[#1b1c1c]">{jet.pax}</p>
                  </div>
                  <div className="bg-[#f5f3f3] rounded-2xl p-3 text-center">
                    <Clock size={14} className="mx-auto text-[#9F7540] mb-1" />
                    <p className="text-xs text-[#747878]">Speed</p>
                    <p className="text-sm font-semibold text-[#1b1c1c]">{jet.speed}</p>
                  </div>
                  <div className="bg-[#f5f3f3] rounded-2xl p-3 text-center">
                    <Plane size={14} className="mx-auto text-[#9F7540] mb-1" />
                    <p className="text-xs text-[#747878]">Range</p>
                    <p className="text-sm font-semibold text-[#1b1c1c]">{jet.range}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {jet.amenities.map((a) => (
                    <span key={a} className="text-[11px] bg-[#efeded] text-[#444748] px-2.5 py-1 rounded-full" style={{ fontFamily: 'Inter, sans-serif' }}>{a}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-[#E8E3DA] pt-5">
                  <div>
                    <p className="text-xs text-[#747878]">From</p>
                    <p className="text-xl font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{jet.price}<span className="text-sm font-normal text-[#747878]">{jet.price !== 'By request' ? ' /hr' : ''}</span></p>
                  </div>
                  <Link
                    href={
                      jet.price === 'By request'
                        ? `${prefix}/concierge`
                        : `${prefix}/book?jet=${encodeURIComponent(jet.name)}&category=${encodeURIComponent(jet.category)}&image=${encodeURIComponent(jet.image)}&price=${encodeURIComponent(jet.price)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}&pax=${encodeURIComponent(pax)}`
                    }
                    className="flex items-center gap-2 bg-[#1b1c1c] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#9F7540] transition-all duration-300"
                  >
                    {jet.price === 'By request' ? 'Request' : 'Book Now'} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function FlightsPage() {
  return (
    <Suspense>
      <FlightsContent />
    </Suspense>
  );
}
