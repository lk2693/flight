import Link from 'next/link';
import { ArrowRight, Wind } from 'lucide-react';

/* ─── Destination data ───────────────────────────────────────────────────── */
const destinations = [
  {
    id: 'mykonos',
    name: 'Mykonos',
    country: 'Greece',
    region: 'Aegean Islands',
    label: 'Island',
    tagline: "The Aegean's Crown Jewel",
    desc: 'Private villas above the Aegean, legendary beach clubs, and sun-drenched evenings at Nammos — all arranged before you land.',
    season: 'June – September',
    price: 'From €12,000 / week',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000&q=90',
    to: 'Mykonos (JMK)',
  },
  {
    id: 'sttropez',
    name: 'Saint-Tropez',
    country: 'France',
    region: 'Côte d\'Azur',
    label: 'Riviera',
    tagline: 'Where the Riviera Dreams',
    desc: 'Superyacht mooring at the old port, the legendary Sénéquier terrace, and private vineyard dinners as the sun sets over the Var.',
    season: 'July – August',
    price: 'From €18,000 / week',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1000&q=90',
    to: 'Nice (NCE)',
  },
  {
    id: 'northern-lights',
    name: 'Northern Lights',
    country: 'Norway',
    region: 'Tromsø · Svalbard',
    label: 'Arctic',
    tagline: 'Beneath the Celestial Spectacle',
    desc: 'Aurora Borealis from a private glass igloo deep in the Arctic wilderness. Dog-sled expeditions at dawn, snowmobile safaris into the tundra, and private polar bear encounters — every moment curated solely for your party.',
    season: 'October – March',
    price: 'From $45,000 / group',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1800&q=90',
    to: 'Tromsø (TOS)',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Indian Ocean',
    region: 'Private Atolls',
    label: 'Private Island',
    tagline: 'The Last Paradise',
    desc: 'Your own overwater villa, bioluminescent lagoons, and dive expeditions into untouched coral gardens.',
    season: 'November – April',
    price: 'From $32,000 / week',
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1000&q=90',
    to: 'Maldives (MLE)',
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Campania',
    label: 'Coast',
    tagline: 'La Dolce Vita, Elevated',
    desc: 'Clifftop villas above Positano, private boat tours to hidden sea caves, and Michelin dining with the Tyrrhenian at your feet.',
    season: 'May – September',
    price: 'From €14,000 / week',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1000&q=90',
    to: 'Rome (CIA)',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Caldera Views',
    label: 'Volcanic Island',
    tagline: "The Caldera's Edge",
    desc: 'Suites carved into the volcanic cliff, infinity pools over the caldera, and catamaran sunsets above Oia.',
    season: 'June – September',
    price: 'From €8,500 / week',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1000&q=90',
    to: 'Santorini (JTR)',
  },
  {
    id: 'lapland',
    name: 'Lapland',
    country: 'Finland',
    region: 'Arctic Circle',
    label: 'Winter Retreat',
    tagline: 'Into the Arctic Winter',
    desc: 'Glass igloo suites under the stars, reindeer safaris at midnight, and a private sauna on a frozen lake at minus twenty.',
    season: 'December – March',
    price: 'From €9,500 / week',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1000&q=90',
    to: 'Rovaniemi (RVN)',
  },
  {
    id: 'borabora',
    name: 'Bora Bora',
    country: 'French Polynesia',
    region: 'Society Islands',
    label: 'Lagoon',
    tagline: 'The Blue Lagoon',
    desc: 'Overwater bungalows above a turquoise lagoon, private motu picnics, and shark-dive excursions at dawn.',
    season: 'May – October',
    price: 'From $28,000 / week',
    image: 'https://images.unsplash.com/photo-1589197331516-4d84b72ebde3?w=1000&q=90',
    to: 'Bora Bora (BOB)',
  },
  {
    id: 'aspen',
    name: 'Aspen',
    country: 'USA',
    region: 'Rocky Mountains',
    label: 'Mountain',
    tagline: 'Powder & Privilege',
    desc: 'Ski-in / ski-out chalets, heli-skiing into untouched backcountry powder, and après at the Little Nell.',
    season: 'December – March',
    price: 'From $22,000 / week',
    image: 'https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=1000&q=90',
    to: 'Aspen (ASE)',
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Kansai',
    label: 'Cultural',
    tagline: 'The Ancient Soul of Japan',
    desc: 'Private ryokan in Higashiyama, after-hours temple access, and kaiseki dinners prepared by a master chef.',
    season: 'March – May · Oct – Nov',
    price: 'From $18,000 / week',
    image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1000&q=90',
    to: 'Osaka (ITM)',
  },
  {
    id: 'patagonia',
    name: 'Patagonia',
    country: 'Argentina · Chile',
    region: 'Torres del Paine',
    label: 'Expedition',
    tagline: 'The Edge of the World',
    desc: 'Private glacial treks, condor-watching at first light, and a luxury lodge where the Andes meets the ice fields.',
    season: 'November – March',
    price: 'From $38,000 / expedition',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000&q=90',
    to: 'Punta Arenas (PUQ)',
  },
  {
    id: 'seychelles',
    name: 'Seychelles',
    country: 'Indian Ocean',
    region: 'Private Islands',
    label: 'Private Island',
    tagline: 'An Island to Yourself',
    desc: 'Barefoot luxury on a private island reserve. Your villa, your beach, your butler — and nothing else for miles.',
    season: 'April – May · Oct – Nov',
    price: 'From $55,000 / week',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1800&q=90',
    to: 'Mahé (SEZ)',
  },
] as const;

/* ─── Card component ─────────────────────────────────────────────────────── */
type DestSize = 'hero' | 'lg' | 'md';

function DestCard({
  dest,
  size = 'md',
}: {
  dest: (typeof destinations)[number];
  size?: DestSize;
}) {
  const heightClass =
    size === 'hero'
      ? 'h-[580px] md:h-[700px]'
      : size === 'lg'
      ? 'h-[500px] md:h-[560px]'
      : 'h-[420px] md:h-[480px]';

  const titleClass =
    size === 'hero'
      ? 'text-5xl md:text-7xl'
      : size === 'lg'
      ? 'text-4xl md:text-5xl'
      : 'text-3xl md:text-4xl';

  return (
    <Link
      href={`/flights?to=${encodeURIComponent(dest.to)}`}
      className={`group relative overflow-hidden rounded-[32px] flex flex-col justify-end ${heightClass} block`}
    >
      {/* Image */}
      <img
        src={dest.image}
        alt={dest.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5 transition-opacity duration-500" />

      {/* Top badge */}
      <div className="absolute top-6 left-6 z-10">
        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-[10px] font-bold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-full">
          <span className="w-1 h-1 rounded-full bg-[#9F7540]" />
          {dest.label}
        </span>
      </div>

      {/* Content */}
      <div className={`relative z-10 ${size === 'hero' ? 'p-10 md:p-14' : 'p-7 md:p-9'}`}>
        {/* Gold line accent */}
        <div className="w-8 h-[1.5px] bg-[#9F7540] mb-5" />

        <p
          className="text-white/45 text-[10px] font-bold tracking-[0.2em] uppercase mb-2.5"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {dest.country} &nbsp;·&nbsp; {dest.season}
        </p>

        <h2
          className={`text-white font-bold leading-[0.95] tracking-tight mb-4 ${titleClass}`}
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          {dest.name}
        </h2>

        <p
          className={`text-white/60 leading-relaxed mb-6 ${
            size === 'hero' ? 'text-base max-w-2xl' : 'text-sm max-w-xs'
          }`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {size === 'hero' ? dest.desc : dest.tagline}
        </p>

        <div className="flex items-center justify-between gap-4">
          <span
            className="text-[#efbe7d] text-sm font-bold tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {dest.price}
          </span>

          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 group-hover:bg-[#9F7540] group-hover:border-[#9F7540]">
            Fly There
            <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function DestinationsPage() {
  const [
    mykonos,
    sttropez,
    northernLights,
    maldives,
    amalfi,
    santorini,
    lapland,
    borabora,
    aspen,
    kyoto,
    patagonia,
    seychelles,
  ] = destinations;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[50vh] flex flex-col justify-end overflow-hidden">
        {/* Background video */}
        <video
          src="/malediven.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Decorative gold orb */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-[#9F7540]/10 blur-[120px] pointer-events-none" />

        {/* Hero content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 pb-20 pt-48">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-white/8 backdrop-blur-md border border-white/15 rounded-full px-5 py-2 mb-8">
            <Wind size={12} className="text-[#9F7540]" />
            <span
              className="text-white/80 text-xs font-bold tracking-[0.2em] uppercase"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Private Aviation Required
            </span>
          </div>

          <h1
            className="text-white text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.92] tracking-tight mb-8 max-w-4xl"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            The World&rsquo;s Most
            <br />
            <span className="text-gold-gradient">Exclusive</span>
            <br />
            Destinations.
          </h1>

          <p
            className="text-white/55 text-lg md:text-xl max-w-xl leading-relaxed mb-10"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Twelve places on earth where entry is earned, not bought. We handle everything — from your jet to your last dinner reservation.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#destinations"
              className="inline-flex items-center gap-2 bg-[#9F7540] hover:bg-[#8a6535] text-white font-semibold px-7 py-4 rounded-full transition-all duration-300 text-sm tracking-wide"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Explore All Destinations
              <ArrowRight size={15} />
            </a>
            <Link
              href="/concierge"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-semibold px-7 py-4 rounded-full transition-all duration-300 text-sm tracking-wide"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Plan with Concierge
            </Link>
          </div>
        </div>
      </section>

      {/* ── DESTINATIONS GRID ────────────────────────────────────────────── */}
      <section
        id="destinations"
        className="bg-[#fbf9f9] py-20 px-6 md:px-16"
      >
        <div className="max-w-[1280px] mx-auto">
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div>
              <p
                className="text-[#9F7540] text-xs font-bold tracking-[0.25em] uppercase mb-3"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                12 Curated Escapes
              </p>
              <h2
                className="text-[#1b1c1c] text-4xl md:text-5xl font-bold leading-tight tracking-tight"
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                Where Every Journey
                <br />
                Becomes a Legend.
              </h2>
            </div>
            <p
              className="text-[#747878] text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Select any destination to browse available aircraft. Our concierge will arrange the rest.
            </p>
          </div>

          {/* Row 1 — Mykonos + St. Tropez (featured pair) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <DestCard dest={mykonos} size="lg" />
            <DestCard dest={sttropez} size="lg" />
          </div>

          {/* Row 2 — Northern Lights (hero, full-width) */}
          <div className="mb-4">
            <DestCard dest={northernLights} size="hero" />
          </div>

          {/* Row 3 — 3-card grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <DestCard dest={maldives} />
            <DestCard dest={amalfi} />
            <DestCard dest={santorini} />
          </div>

          {/* Row 4 — Lapland + Bora Bora (featured pair) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <DestCard dest={lapland} size="lg" />
            <DestCard dest={borabora} size="lg" />
          </div>

          {/* Row 5 — 3-card grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <DestCard dest={aspen} />
            <DestCard dest={kyoto} />
            <DestCard dest={patagonia} />
          </div>

          {/* Row 6 — Seychelles (full-width signature closer) */}
          <div>
            <DestCard dest={seychelles} size="hero" />
          </div>
        </div>
      </section>

      {/* ── CONCIERGE CTA ────────────────────────────────────────────────── */}
      <section className="bg-[#1b1c1c] py-28 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-3xl">
            {/* Gold accent */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-px bg-[#9F7540]" />
              <span
                className="text-[#9F7540] text-xs font-bold tracking-[0.25em] uppercase"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Exclusive Access
              </span>
            </div>

            <h2
              className="text-white text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Not every destination
              <br />
              is for everyone.{' '}
              <span className="text-gold-gradient">Yours is.</span>
            </h2>

            <p
              className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Our private travel team has spent years forging relationships with the world&rsquo;s most exclusive properties, chefs, and experience providers. One call grants you access to all of it.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/concierge"
                className="inline-flex items-center gap-2 bg-[#9F7540] hover:bg-[#8a6535] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-sm tracking-wide"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Speak with a Travel Director
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 bg-white/8 border border-white/15 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-sm tracking-wide"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                View Membership Tiers
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
              {[
                { number: '120+', label: 'Countries Served' },
                { number: '6,000+', label: 'Private Properties' },
                { number: '24/7', label: 'Travel Director Access' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-white text-3xl md:text-4xl font-bold mb-1 tracking-tight"
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  >
                    {stat.number}
                  </p>
                  <p
                    className="text-white/40 text-xs tracking-wide uppercase"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
