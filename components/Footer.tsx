import Link from 'next/link';

const footerLinks = {
  Services: ['Private Flights', 'Luxury Stays', 'Experiences', 'VIP Events', 'Concierge'],
  Company: ['About', 'Careers', 'Press', 'Partners'],
  Support: ['Help Center', 'Safety', 'Privacy Policy', 'Terms'],
};

export default function Footer() {
  return (
    <footer className="bg-[#1b1c1c] text-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <p
              className="text-[22px] font-bold tracking-tight mb-4"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              AERO<span style={{ color: '#9F7540' }}>VOYAGE</span>
            </p>
            <p className="text-[#a0a0a0] text-sm leading-relaxed max-w-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
              The world's most exclusive platform for private aviation, bespoke travel, and elite experiences.
            </p>
            <Link
              href="/concierge"
              className="mt-6 inline-block bg-[#9F7540] text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#b8884a] transition-all duration-300"
            >
              Request a Concierge
            </Link>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p
                className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#606060] mb-5"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {category}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-[#a0a0a0] hover:text-white transition-colors"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2e2e2e] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#606060]" style={{ fontFamily: 'Inter, sans-serif' }}>
            © {new Date().getFullYear()} AeroVoyage. All rights reserved.
          </p>
          <p className="text-xs text-[#606060]" style={{ fontFamily: 'Inter, sans-serif' }}>
            "True luxury is not just where you go, but how the world moves around you."
          </p>
        </div>
      </div>
    </footer>
  );
}
