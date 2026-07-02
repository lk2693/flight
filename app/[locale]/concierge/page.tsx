'use client';

import { useState } from 'react';
import {
  Phone, Mail, MessageCircle, ChevronDown, Send,
  CheckCircle, Calendar, Clock, Star, Shield,
} from 'lucide-react';
import Image from 'next/image';

const serviceTypes = [
  'Privatjet-Charter',
  'Luxusunterkunft / Villa',
  'Kuratiertes Erlebnis',
  'VIP-Veranstaltungszugang',
  'Privater Transfer / Limousine',
  'Lounge & Terminal-Zugang',
  'Multi-Service-Paket',
  'Sonstige / individuelle Anfrage',
];

const ADVISOR = {
  name: 'Patrick Brinkmann',
  title: 'Ihr persönlicher Reiseberater',
  phone: '+49 151 000 00 000',
  whatsapp: 'https://wa.me/4915100000000',
  email: 'concierge@aerovoyage.com',
  photo: '/team/advisor.png',
  since: '2019',
  languages: ['Deutsch', 'Englisch', 'Französisch'],
  specialties: ['Privatjet-Charter', 'Mediterrane Reisen', 'VIP-Events'],
};

export default function ConciergePage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '',
    departure: '', destination: '', date: '',
    passengers: '', budget: '', notes: '',
  });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      {/* Hero */}
      <div className="relative pt-32 pb-16 bg-[#1b1c1c] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1800&q=80"
          alt="Private aviation"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9F7540]" />
            <span className="text-white/80 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
              Weißhandschuh-Service
            </span>
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-4 max-w-2xl" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            Ihr persönlicher<br />Ansprechpartner.
          </h1>
          <p className="text-white/55 text-lg max-w-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            Kein Callcenter. Keine Warteschleife. Direkt Ihr Berater — rund um die Uhr erreichbar.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

          {/* Left: Advisor card (sticky) */}
          <div className="lg:col-span-2 lg:sticky lg:top-28 flex flex-col gap-4">

            {/* Profile card */}
            <div className="bg-white rounded-[32px] overflow-hidden border border-[#E8E3DA] shadow-card">
              {/* Photo */}
              <div className="relative bg-gradient-to-b from-[#f0ede8] to-[#e8e4de] overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image
                  src={ADVISOR.photo}
                  alt={ADVISOR.name}
                  fill
                  className="object-contain object-bottom"
                  priority
                />
                {/* Availability badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[11px] font-semibold text-[#1b1c1c]" style={{ fontFamily: 'Inter, sans-serif' }}>Jetzt verfügbar</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-7">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h2 className="text-xl font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{ADVISOR.name}</h2>
                    <p className="text-[#9F7540] text-sm font-medium mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{ADVISOR.title}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-[#9F7540]/10 rounded-full px-2.5 py-1 shrink-0">
                    <Star size={10} className="text-[#9F7540] fill-[#9F7540]" />
                    <span className="text-[11px] font-bold text-[#9F7540]" style={{ fontFamily: 'Inter, sans-serif' }}>Elite</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 mt-3 mb-5">
                  <Shield size={11} className="text-[#a0a0a0]" />
                  <span className="text-xs text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    AeroVoyage-Berater seit {ADVISOR.since}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {ADVISOR.specialties.map((s) => (
                    <span key={s} className="text-[11px] font-medium bg-[#f5f3f3] text-[#444748] border border-[#E8E3DA] rounded-full px-3 py-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {s}
                    </span>
                  ))}
                </div>

                <a
                  href={`tel:${ADVISOR.phone}`}
                  className="flex items-center justify-center gap-2.5 w-full bg-[#1b1c1c] hover:bg-[#9F7540] text-white font-semibold py-4 rounded-2xl transition-all duration-300 mb-3"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Phone size={15} />
                  Jetzt anrufen
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={ADVISOR.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#1b8a3f] font-medium py-3 rounded-2xl transition-all text-sm border border-[#25D366]/20"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <MessageCircle size={13} />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${ADVISOR.email}`}
                    className="flex items-center justify-center gap-2 bg-[#f5f3f3] hover:bg-[#eeece8] text-[#444748] font-medium py-3 rounded-2xl transition-all text-sm border border-[#E8E3DA]"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <Mail size={13} />
                    E-Mail
                  </a>
                </div>
              </div>
            </div>

            {/* Info tiles */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl p-4 border border-[#E8E3DA] shadow-card">
                <div className="w-8 h-8 rounded-xl bg-[#9F7540]/10 flex items-center justify-center mb-2.5">
                  <Clock size={14} className="text-[#9F7540]" />
                </div>
                <p className="text-xs font-bold text-[#1b1c1c] mb-0.5" style={{ fontFamily: 'Manrope, sans-serif' }}>24 / 7</p>
                <p className="text-[11px] text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Erreichbarkeit</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-[#E8E3DA] shadow-card">
                <div className="w-8 h-8 rounded-xl bg-[#9F7540]/10 flex items-center justify-center mb-2.5">
                  <Calendar size={14} className="text-[#9F7540]" />
                </div>
                <p className="text-xs font-bold text-[#1b1c1c] mb-0.5" style={{ fontFamily: 'Manrope, sans-serif' }}>≤ 2 Std.</p>
                <p className="text-[11px] text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Antwortzeit</p>
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white rounded-2xl p-5 border border-[#E8E3DA] shadow-card">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Sprachen</p>
              <div className="flex flex-wrap gap-2">
                {ADVISOR.languages.map((l) => (
                  <span key={l} className="text-xs font-medium text-[#1b1c1c] bg-[#f5f3f3] border border-[#E8E3DA] rounded-full px-3 py-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Quote */}
            <div className="bg-[#1b1c1c] rounded-2xl p-5">
              <p className="text-white/75 text-sm leading-relaxed italic" style={{ fontFamily: 'Manrope, sans-serif' }}>
                „Ich kümmere mich persönlich um jede Anfrage — von der ersten Idee bis zur sicheren Landung."
              </p>
              <p className="text-[#9F7540] text-xs font-semibold mt-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                — {ADVISOR.name}
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-[32px] p-12 shadow-card border border-[#E8E3DA] text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={28} className="text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-[#1b1c1c] mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Anfrage eingegangen.
                </h2>
                <p className="text-[#747878] text-base mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {ADVISOR.name} meldet sich persönlich innerhalb von 2 Stunden. Für dringende Anfragen rufen Sie direkt an.
                </p>
                <a
                  href={`tel:${ADVISOR.phone}`}
                  className="inline-flex items-center gap-2 bg-[#1b1c1c] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#9F7540] transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Phone size={14} /> {ADVISOR.phone}
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-[32px] p-8 md:p-12 shadow-card border border-[#E8E3DA]">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-[#1b1c1c] mb-1.5" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Persönliche Anfrage stellen
                  </h2>
                  <p className="text-[#747878] text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {ADVISOR.name} bereitet Ihnen ein maßgeschneidertes Angebot innerhalb von 2 Stunden vor.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Vollständiger Name</label>
                    <input required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Alessandro Ferrari"
                      className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all" style={{ fontFamily: 'Inter, sans-serif' }} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>E-Mail-Adresse</label>
                    <input required type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="ihre@email.com"
                      className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all" style={{ fontFamily: 'Inter, sans-serif' }} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Telefon / WhatsApp</label>
                    <input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+49 170 000 0000"
                      className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all" style={{ fontFamily: 'Inter, sans-serif' }} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Art der Anfrage</label>
                    <div className="relative">
                      <select required value={form.service} onChange={(e) => update('service', e.target.value)}
                        className="w-full appearance-none bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all pr-10" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <option value="">Bitte auswählen…</option>
                        {serviceTypes.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#747878] pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Abflugort</label>
                    <input value={form.departure} onChange={(e) => update('departure', e.target.value)} placeholder="München (MUC)"
                      className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all" style={{ fontFamily: 'Inter, sans-serif' }} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Zielort</label>
                    <input value={form.destination} onChange={(e) => update('destination', e.target.value)} placeholder="Mykonos (JMK)"
                      className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all" style={{ fontFamily: 'Inter, sans-serif' }} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Gewünschtes Datum</label>
                    <input type="date" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={(e) => update('date', e.target.value)}
                      className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all" style={{ fontFamily: 'Inter, sans-serif' }} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Passagiere / Gäste</label>
                    <div className="relative">
                      <select value={form.passengers} onChange={(e) => update('passengers', e.target.value)}
                        className="w-full appearance-none bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all pr-10" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <option value="">Bitte auswählen…</option>
                        {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,'15+'].map((n) => (
                          <option key={n} value={n}>{n} {Number(n) === 1 ? 'Person' : 'Personen'}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#747878] pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Budgetrahmen (optional)</label>
                    <div className="relative">
                      <select value={form.budget} onChange={(e) => update('budget', e.target.value)}
                        className="w-full appearance-none bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all pr-10" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <option value="">Keine Angabe</option>
                        <option>Unter 10.000 €</option>
                        <option>10.000 € – 50.000 €</option>
                        <option>50.000 € – 150.000 €</option>
                        <option>150.000 € – 500.000 €</option>
                        <option>500.000 €+</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#747878] pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>Besondere Wünsche / Notizen</label>
                    <textarea rows={4} value={form.notes} onChange={(e) => update('notes', e.target.value)}
                      placeholder="Ernährungswünsche, Catering-Präferenzen, Sicherheitsanforderungen, individuelle Details…"
                      className="bg-[#f5f3f3] rounded-2xl px-5 py-4 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/40 transition-all resize-none" style={{ fontFamily: 'Inter, sans-serif' }} />
                  </div>
                </div>

                <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-5">
                  <p className="text-xs text-[#a0a0a0] max-w-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Ihre Daten werden absolut vertraulich behandelt. Wir geben keine Kundendaten weiter.
                  </p>
                  <button type="submit"
                    className="flex items-center gap-2.5 bg-[#1b1c1c] hover:bg-[#9F7540] text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 whitespace-nowrap"
                    style={{ fontFamily: 'Inter, sans-serif' }}>
                    <Send size={14} /> Anfrage senden
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
