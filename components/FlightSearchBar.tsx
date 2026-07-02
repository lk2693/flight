'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, MapPin, Calendar, Users, ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';

const popularRoutes = [
  // ── Germany ──────────────────────────────────────────────────────
  'Berlin (BER)',         'Braunschweig (BWE)',   'Hannover (HAJ)',
  'Hamburg (HAM)',        'Munich (MUC)',          'Frankfurt (FRA)',
  'Stuttgart (STR)',      'Düsseldorf (DUS)',      'Cologne (CGN)',
  'Leipzig (LEJ)',        'Dresden (DRS)',          'Nuremberg (NUE)',
  'Bremen (BRE)',         'Erfurt (ERF)',           'Rostock (RLG)',
  // ── Western Europe ───────────────────────────────────────────────
  'London (LCY)',         'Paris (CDG)',            'Nice (NCE)',
  'Cannes (CEQ)',         'Monaco (MCM)',           'Zurich (ZRH)',
  'Geneva (GVA)',         'Vienna (VIE)',           'Amsterdam (AMS)',
  'Brussels (BRU)',       'Lisbon (LIS)',           'Madrid (MAD)',
  'Barcelona (BCN)',      'Ibiza (IBZ)',            'Palma de Mallorca (PMI)',
  'Marbella (AGP)',       'Milan (LIN)',            'Rome (CIA)',
  'Venice (VCE)',         'Florence (FLR)',
  // ── Eastern & Northern Europe ────────────────────────────────────
  'Prague (PRG)',         'Budapest (BUD)',         'Athens (ATH)',
  'Mykonos (JMK)',        'Santorini (JTR)',        'Corfu (CFU)',
  'Copenhagen (CPH)',     'Stockholm (ARN)',        'Oslo (OSL)',
  'Helsinki (HEL)',       'Warsaw (WAW)',           'Tromsø (TOS)',
  'Rovaniemi (RVN)',
  // ── Global ───────────────────────────────────────────────────────
  'Dubai (DXB)',          'New York (TEB)',         'Miami (OPF)',
  'Los Angeles (VNY)',    'Maldives (MLE)',         'St. Barts (SBH)',
  'Aspen (ASE)',          'Saint-Tropez (LTT)',     'Bora Bora (BOB)',
  'Seychelles (SEZ)',     'Kyoto via Osaka (ITM)', 'Patagonia (PUQ)',
];

export default function FlightSearchBar() {
  const router = useRouter();
  const t = useTranslations('search');
  const [tripType, setTripType] = useState<'charter' | 'oneway' | 'roundtrip'>('charter');
  const [from, setFrom] = useState('London (LHR)');
  const [to, setTo] = useState('Nice (NCE)');
  const [date, setDate] = useState('');
  const [pax, setPax] = useState(2);

  const handleSearch = () => {
    const params = new URLSearchParams({ from, to, date, pax: String(pax), type: tripType });
    router.push(`/flights?${params.toString()}`);
  };

  return (
    <div className="glass-white rounded-3xl p-5 md:p-6 w-full max-w-3xl">
      {/* Type tabs */}
      <div className="flex gap-2 mb-5">
        {(['charter', 'oneway', 'roundtrip'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setTripType(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              tripType === type
                ? 'bg-[#1b1c1c] text-white'
                : 'bg-[#efeded] text-[#444748] hover:bg-[#e4e2e2]'
            }`}
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {type === 'charter' ? t('privateCharter') : type === 'oneway' ? t('oneWay') : t('roundTrip')}
          </button>
        ))}
      </div>

      {/* Search fields */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* From */}
        <div className="relative group">
          <label className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] block mb-1.5 px-1" style={{ fontFamily: 'Inter, sans-serif' }}>{t('from')}</label>
          <div className="relative">
            <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9F7540]" />
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-[#f5f3f3] rounded-xl pl-8 pr-3 py-3 text-sm font-medium text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
              list="from-airports"
            />
            <datalist id="from-airports">
              {popularRoutes.map((r) => <option key={r} value={r} />)}
            </datalist>
          </div>
        </div>

        {/* To */}
        <div className="relative">
          <label className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] block mb-1.5 px-1" style={{ fontFamily: 'Inter, sans-serif' }}>{t('to')}</label>
          <div className="relative">
            <Plane size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9F7540]" />
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-[#f5f3f3] rounded-xl pl-8 pr-3 py-3 text-sm font-medium text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
              list="to-airports"
            />
            <datalist id="to-airports">
              {popularRoutes.map((r) => <option key={r} value={r} />)}
            </datalist>
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] block mb-1.5 px-1" style={{ fontFamily: 'Inter, sans-serif' }}>{t('date')}</label>
          <div className="relative">
            <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9F7540]" />
            <input
              type="date"
              value={date}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#f5f3f3] rounded-xl pl-8 pr-3 py-3 text-sm font-medium text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
        </div>

        {/* Passengers */}
        <div>
          <label className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] block mb-1.5 px-1" style={{ fontFamily: 'Inter, sans-serif' }}>{t('passengers')}</label>
          <div className="relative">
            <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9F7540]" />
            <select
              value={pax}
              onChange={(e) => setPax(Number(e.target.value))}
              className="w-full bg-[#f5f3f3] rounded-xl pl-8 pr-8 py-3 text-sm font-medium text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] appearance-none transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? t('passenger') : t('passengers')}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#747878] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSearch}
          className="bg-[#1b1c1c] text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#9F7540] transition-all duration-300 flex items-center gap-2 text-sm"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {t('findAvailability')}
          <Plane size={14} />
        </button>
      </div>
    </div>
  );
}
