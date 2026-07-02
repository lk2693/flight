'use client';

import { useEffect } from 'react';
import { X, Printer, Plane, Calendar, Clock, Users } from 'lucide-react';
import type { Booking, User } from '@/contexts/AuthContext';

interface Props {
  booking: Booking;
  user: User;
  onClose: () => void;
}

/* ── Tiny SVG QR-code placeholder ─────────────────────────────────────── */
function QrPlaceholder() {
  // 5×5 pattern — purely decorative
  const cells = [
    [1,1,1,1,1],
    [1,0,1,0,1],
    [1,1,0,1,1],
    [1,0,1,0,1],
    [1,1,1,1,1],
  ];
  return (
    <svg width="80" height="80" viewBox="0 0 5 5" shapeRendering="crispEdges">
      {cells.map((row, r) =>
        row.map((cell, c) =>
          cell ? <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#1b1c1c" /> : null
        )
      )}
    </svg>
  );
}

function extractIATA(str: string) {
  return str.match(/\(([A-Z]{3})\)/)?.[1] ?? str.slice(0, 3).toUpperCase();
}
function extractCity(str: string) {
  return str.split(' (')[0];
}

export default function BoardingPassModal({ booking, user, onClose }: Props) {
  const fromCode = booking.from ? extractIATA(booking.from) : '---';
  const toCode   = booking.to   ? extractIATA(booking.to)   : '---';
  const fromCity = booking.from ? extractCity(booking.from) : '';
  const toCity   = booking.to   ? extractCity(booking.to)   : '';

  const dateStr = new Date(booking.date).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });

  // Close on Escape
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-[32px] overflow-hidden w-full max-w-lg shadow-2xl" id="boarding-pass-root">
        {/* ── Top bar ──────────────────────────────────────────────────────── */}
        <div className="bg-[#1b1c1c] flex items-center justify-between px-7 py-5 print:hidden">
          <div>
            <p className="text-[#9F7540] text-xs font-bold tracking-[0.2em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
              Boarding Pass
            </p>
            <p className="text-white text-lg font-bold" style={{ fontFamily: 'Manrope, sans-serif' }}>
              {fromCode} → {toCode}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <Printer size={13} /> Save / Print
            </button>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all">
              <X size={14} className="text-white" />
            </button>
          </div>
        </div>

        {/* ── Pass body ────────────────────────────────────────────────────── */}
        <div id="boarding-pass-print" className="p-7 bg-white">
          {/* Logo */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-lg font-bold tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
              AERO<span style={{ color: '#9F7540' }}>VOYAGE</span>
            </p>
            <span className="text-[10px] font-bold bg-green-50 text-green-700 px-3 py-1 rounded-full uppercase tracking-widest" style={{ fontFamily: 'Inter, sans-serif' }}>
              Confirmed
            </span>
          </div>

          {/* Route */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1">
              <p className="text-[10px] text-[#a0a0a0] font-bold uppercase tracking-widest mb-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>From</p>
              <p className="text-5xl font-bold text-[#1b1c1c] leading-none tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>{fromCode}</p>
              <p className="text-sm text-[#747878] mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{fromCity}</p>
            </div>

            <div className="flex flex-col items-center gap-1 px-2">
              <div className="w-20 flex items-center">
                <div className="flex-1 h-px bg-[#E8E3DA]" />
                <Plane size={16} className="text-[#9F7540] mx-1" />
                <div className="flex-1 h-px bg-[#E8E3DA]" />
              </div>
              {booking.flightDuration && (
                <p className="text-[10px] text-[#c4c7c7] font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {booking.flightDuration}
                </p>
              )}
            </div>

            <div className="flex-1 text-right">
              <p className="text-[10px] text-[#a0a0a0] font-bold uppercase tracking-widest mb-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>To</p>
              <p className="text-5xl font-bold text-[#1b1c1c] leading-none tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>{toCode}</p>
              <p className="text-sm text-[#747878] mt-1 text-right" style={{ fontFamily: 'Inter, sans-serif' }}>{toCity}</p>
            </div>
          </div>

          {/* Detail row */}
          <div className="grid grid-cols-3 gap-4 bg-[#f5f3f3] rounded-2xl p-5 mb-6">
            {[
              { label: 'Passenger',  value: `${user.firstName} ${user.lastName}`, icon: Users    },
              { label: 'Date',       value: dateStr,                               icon: Calendar },
              { label: 'Departure',  value: booking.time ?? 'On Request',          icon: Clock    },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label}>
                <p className="flex items-center gap-1 text-[9px] text-[#a0a0a0] font-bold uppercase tracking-widest mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <Icon size={9} /> {label}
                </p>
                <p className="text-sm font-bold text-[#1b1c1c] leading-snug" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
              </div>
            ))}
          </div>

          {/* Dashed divider — simulates tear-off */}
          <div className="relative my-1">
            <div className="border-t border-dashed border-[#E8E3DA]" />
            <div className="absolute left-[-28px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#f5f3f3]" />
            <div className="absolute right-[-28px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#f5f3f3]" />
          </div>

          {/* Stub row */}
          <div className="flex items-center justify-between pt-5">
            <div className="space-y-3">
              {[
                { label: 'Aircraft',   value: booking.aircraft  ?? 'Private Charter' },
                { label: 'Tail No.',   value: booking.tailNumber ?? 'On Assignment'   },
                { label: 'Seat',       value: 'Private Suite'                         },
                { label: 'Gate',       value: 'Private Terminal'                      },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[9px] text-[#a0a0a0] font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                  <p className="text-sm font-bold text-[#1b1c1c]" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
                </div>
              ))}
            </div>

            {/* QR code */}
            <div className="flex flex-col items-center gap-2">
              <div className="p-2 bg-white border border-[#E8E3DA] rounded-xl">
                <QrPlaceholder />
              </div>
              <p className="text-[9px] text-[#c4c7c7] font-mono tracking-widest">
                AV-{booking.id.toUpperCase().slice(-6)}
              </p>
            </div>
          </div>

          {/* Gold bar */}
          <div className="mt-6 h-1 rounded-full bg-gradient-to-r from-[#9F7540] via-[#efbe7d] to-[#9F7540]" />
        </div>
      </div>

      {/* Print styles injected inline */}
      <style>{`
        @media print {
          body > *:not(#boarding-pass-root) { display: none !important; }
          #boarding-pass-root { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; }
          .print\\:hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
}
