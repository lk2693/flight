import Link from 'next/link';
import { ArrowRight, MapPin, Calendar, Star, Users } from 'lucide-react';

const events = [
  {
    category: 'Formula 1',
    title: 'Monaco Grand Prix VIP',
    location: 'Monaco',
    date: 'May 22–25, 2026',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80',
    price: '€45,000 / person',
    availability: 'Very Limited',
    desc: 'Paddock Club access, pit lane walk, meet & greet with drivers, superyacht hospitality.',
    tags: ['F1', 'Paddock Club', 'Superyacht'],
  },
  {
    category: 'Art',
    title: 'Art Basel Private Preview',
    location: 'Basel, Switzerland',
    date: 'June 11–15, 2026',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
    price: '€12,000 / person',
    availability: 'Available',
    desc: 'Private vernissage access, curated gallery tours with a specialist, collector dinners.',
    tags: ['Art', 'Private Preview', 'Collector'],
  },
  {
    category: 'Fashion',
    title: 'Paris Haute Couture Week',
    location: 'Paris, France',
    date: 'July 7–10, 2026',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    price: '€22,000 / person',
    availability: 'Invitation Only',
    desc: 'Front row seats at Chanel, Dior, Valentino shows. Private dinner with a creative director.',
    tags: ['Fashion', 'Couture', 'Paris'],
  },
  {
    category: 'Music',
    title: 'Cannes Film Festival',
    location: 'Cannes, France',
    date: 'May 12–23, 2026',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    price: '€30,000 / person',
    availability: 'Limited',
    desc: 'Red carpet access, private villa on La Croisette, yacht parties, exclusive aftershow events.',
    tags: ['Cinema', 'Red Carpet', 'Yacht'],
  },
  {
    category: 'Charity',
    title: 'Monte-Carlo Gala',
    location: 'Monaco',
    date: 'September 19, 2026',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80',
    price: '€18,000 / couple',
    availability: 'Available',
    desc: 'Black tie charity gala hosted by the Prince of Monaco. Bespoke couture service included.',
    tags: ['Gala', 'Black Tie', 'Monaco'],
  },
  {
    category: 'Sports',
    title: 'Wimbledon Royal Box',
    location: 'London, UK',
    date: 'July 1–14, 2026',
    image: 'https://images.unsplash.com/photo-1531315630201-bb15abeb1653?w=800&q=80',
    price: '£8,500 / day',
    availability: 'Available',
    desc: 'Royal Box hospitality, Centre Court finals, Pimm\'s afternoon and private transfer from your estate.',
    tags: ['Tennis', 'Royal Box', 'London'],
  },
];

const availabilityColor: Record<string, string> = {
  'Very Limited': 'bg-red-50 text-red-600 border border-red-100',
  'Limited': 'bg-amber-50 text-amber-700 border border-amber-100',
  'Available': 'bg-green-50 text-green-700 border border-green-100',
  'Invitation Only': 'bg-purple-50 text-purple-700 border border-purple-100',
};

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative min-h-[50vh] flex items-end overflow-hidden">
        <video
          src="/racing.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 pb-16 pt-36">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
            <span className="text-white/90 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>VIP Events</span>
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            Events Worth<br />Flying For.
          </h1>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((ev) => (
            <div
              key={ev.title}
              className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-400 border border-[#E8E3DA]"
            >
              <div className="relative h-52 overflow-hidden">
                <img src={ev.image} alt={ev.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#9F7540] text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-widest">{ev.category}</span>
                </div>
                <div className={`absolute top-4 right-4 text-[10px] font-semibold px-3 py-1 rounded-full ${availabilityColor[ev.availability]}`}>
                  {ev.availability}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-2 text-xs text-[#747878]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <span className="flex items-center gap-1"><MapPin size={11} className="text-[#9F7540]" />{ev.location}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} className="text-[#9F7540]" />{ev.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1b1c1c] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>{ev.title}</h3>
                <p className="text-sm text-[#747878] leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>{ev.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {ev.tags.map((tag) => (
                    <span key={tag} className="text-[11px] bg-[#efeded] text-[#444748] px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-[#E8E3DA] pt-5">
                  <p className="text-base font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{ev.price}</p>
                  <Link href="/concierge" className="flex items-center gap-2 bg-[#1b1c1c] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#9F7540] transition-all duration-300">
                    Reserve <ArrowRight size={14} />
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
