import Link from 'next/link';
import { ArrowRight, MapPin, Star } from 'lucide-react';

const experiences = [
  {
    category: 'Safari',
    title: 'Serengeti Private Safari',
    location: 'Tanzania',
    duration: '7 Days',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80',
    price: 'From $28,500 / person',
    rating: 5.0,
    desc: 'Exclusive game drives in private conservancies. Fly-in camping and guided tracking with expert rangers.',
    tags: ['Wildlife', 'Bush Camp', 'Fly-In'],
  },
  {
    category: 'Yacht',
    title: 'Mediterranean Superyacht',
    location: 'French Riviera → Amalfi',
    duration: '10 Days',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80',
    price: 'From €85,000 / week',
    rating: 4.98,
    desc: 'Charter a 60m superyacht from Monaco to Positano. Private chef, dive equipment, jet skis included.',
    tags: ['Superyacht', 'Chef', 'Diving'],
  },
  {
    category: 'Wellness',
    title: 'Alpine Detox Retreat',
    location: 'Swiss Alps',
    duration: '5 Days',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80',
    price: 'From CHF 12,000 / person',
    rating: 4.96,
    desc: 'A medically curated wellness programme in a private chalet. Biohacking, altitude training, and spa rituals.',
    tags: ['Wellness', 'Medical', 'Alpine'],
  },
  {
    category: 'Motorsport',
    title: 'F1 VIP Paddock Experience',
    location: 'Monaco Grand Prix',
    duration: '3 Days',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80',
    price: 'From €45,000 / person',
    rating: 5.0,
    desc: 'Paddock Club access, pit lane walks, meet the drivers, helicopter transfers and superyacht hospitality.',
    tags: ['F1', 'Paddock Club', 'Monaco'],
  },
  {
    category: 'Gastronomy',
    title: 'Private Culinary Journey',
    location: 'Tuscany, Italy',
    duration: '4 Days',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    price: 'From €8,500 / couple',
    rating: 4.95,
    desc: 'Personal Michelin chef, estate winery tours, truffle hunts, and farm-to-table dinner under the Tuscan stars.',
    tags: ['Gastronomy', 'Wine', 'Truffle'],
  },
  {
    category: 'Adventure',
    title: 'Polar Expedition',
    location: 'Svalbard, Norway',
    duration: '8 Days',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    price: 'From $55,000 / group',
    rating: 4.97,
    desc: 'Northern Lights from a private cabin. Dogsledding, snowmobile expeditions, and polar bear safaris.',
    tags: ['Arctic', 'Aurora', 'Dog Sled'],
  },
];

export default function ExperiencesPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative min-h-[50vh] flex items-end overflow-hidden">
        <video
          src="/erlebnisse.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/75" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 pb-16 pt-36">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
            <span className="text-white/90 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>Curated Experiences</span>
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            The World,<br />Exclusively Yours.
          </h1>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-400 border border-[#E8E3DA]"
            >
              <div className="relative h-56 overflow-hidden">
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#9F7540] text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-widest">{exp.category}</span>
                </div>
                <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2.5 py-1">
                  <Star size={10} className="text-[#efbe7d] fill-[#efbe7d]" />
                  <span className="text-white text-xs font-semibold">{exp.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin size={12} className="text-[#9F7540]" />
                  <span className="text-xs text-[#747878]">{exp.location}</span>
                  <span className="text-xs text-[#c4c7c7] ml-1">· {exp.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1b1c1c] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>{exp.title}</h3>
                <p className="text-sm text-[#747878] leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>{exp.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="text-[11px] bg-[#efeded] text-[#444748] px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-[#E8E3DA] pt-5">
                  <p className="text-base font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{exp.price}</p>
                  <Link href="/concierge" className="flex items-center gap-2 bg-[#1b1c1c] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#9F7540] transition-all duration-300">
                    Request <ArrowRight size={14} />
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
