import Link from 'next/link';
import { ArrowRight, MapPin, Star, Wifi, Car, Utensils, Dumbbell } from 'lucide-react';

const stays = [
  {
    location: 'Côte d\'Azur, France',
    name: 'Villa Lumière',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    type: 'Private Villa',
    rooms: 7, guests: 14, rating: 5.0,
    price: '€18,500 / night',
    amenities: [Wifi, Car, Utensils, Dumbbell],
    tags: ['Infinity Pool', 'Helipad', 'Private Beach'],
  },
  {
    location: 'Maldives',
    name: 'The Atoll Residence',
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80',
    type: 'Private Island',
    rooms: 5, guests: 10, rating: 5.0,
    price: '$32,000 / night',
    amenities: [Wifi, Car, Utensils, Dumbbell],
    tags: ['Private Island', 'Dive Center', 'Seaplane Transfer'],
  },
  {
    location: 'Swiss Alps, Switzerland',
    name: 'Chalet Étoile',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
    type: 'Alpine Chalet',
    rooms: 8, guests: 16, rating: 4.98,
    price: 'CHF 25,000 / night',
    amenities: [Wifi, Car, Utensils, Dumbbell],
    tags: ['Ski-in/Ski-out', 'Spa', 'Private Chef'],
  },
  {
    location: 'Amalfi Coast, Italy',
    name: 'Palazzo del Mare',
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80',
    type: 'Historic Palace',
    rooms: 10, guests: 20, rating: 4.97,
    price: '€22,000 / night',
    amenities: [Wifi, Car, Utensils, Dumbbell],
    tags: ['Cliffside', 'Yacht Dock', 'Wine Cellar'],
  },
  {
    location: 'Bali, Indonesia',
    name: 'Sanctum Ubud',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    type: 'Jungle Estate',
    rooms: 6, guests: 12, rating: 4.96,
    price: '$8,500 / night',
    amenities: [Wifi, Car, Utensils, Dumbbell],
    tags: ['Jungle Pool', 'Wellness Center', 'Butler Service'],
  },
  {
    location: 'Mykonos, Greece',
    name: 'Aegean Dream Villa',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    type: 'Cycladic Villa',
    rooms: 5, guests: 10, rating: 4.99,
    price: '€14,000 / night',
    amenities: [Wifi, Car, Utensils, Dumbbell],
    tags: ['Sea Views', 'Infinity Pool', 'Concierge'],
  },
];

export default function StaysPage() {
  return (
    <>
      {/* Header */}
      <div className="pt-32 pb-20 relative overflow-hidden bg-[#1b1c1c]">
        <video
          src="/unterkunft.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
            <span className="text-white/80 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>Exclusive Stays</span>
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            Extraordinary Estates.
          </h1>
          <p className="text-white/60 text-lg max-w-xl" style={{ fontFamily: 'Inter, sans-serif' }}>
            Handpicked private villas, islands, and palaces — each with dedicated staff and a personal concierge.
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stays.map((stay) => (
            <div
              key={stay.name}
              className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-400 border border-[#E8E3DA]"
            >
              <div className="relative h-60 overflow-hidden">
                <img src={stay.image} alt={stay.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-widest">{stay.type}</span>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1">
                  <MapPin size={12} className="text-[#efbe7d]" />
                  <span className="text-white text-xs font-medium">{stay.location}</span>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2.5 py-1">
                  <Star size={10} className="text-[#efbe7d] fill-[#efbe7d]" />
                  <span className="text-white text-xs font-semibold">{stay.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1b1c1c] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>{stay.name}</h3>
                <p className="text-sm text-[#747878] mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {stay.rooms} Suites · Up to {stay.guests} Guests
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {stay.tags.map((tag) => (
                    <span key={tag} className="text-[11px] bg-[#efeded] text-[#444748] px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-[#E8E3DA] pt-5">
                  <div>
                    <p className="text-xs text-[#747878] mb-0.5">From</p>
                    <p className="text-lg font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{stay.price}</p>
                  </div>
                  <Link
                    href="/concierge"
                    className="flex items-center gap-2 bg-[#1b1c1c] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#9F7540] transition-all duration-300"
                  >
                    Enquire <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bundle CTA */}
        <div className="mt-16 bg-[#f5f3f3] rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 border border-[#E8E3DA]">
          <div>
            <p className="text-[#9F7540] text-xs font-semibold tracking-widest uppercase mb-3">Fly & Stay Bundle</p>
            <h3 className="text-3xl font-bold text-[#1b1c1c] mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>Arrive in the same style.</h3>
            <p className="text-[#747878] text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Combine your private jet with any of our estates and save up to 15% — with seamless ground transfer included.</p>
          </div>
          <Link href="/concierge" className="shrink-0 flex items-center gap-2 bg-[#1b1c1c] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#9F7540] transition-all duration-300 whitespace-nowrap">
            Bundle & Request <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </>
  );
}
