'use client';

import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { MessageCircle, X, Send, Plane, Phone, Sparkles, Zap } from 'lucide-react';

interface Message {
  id: string;
  from: 'bot' | 'user';
  text: string;
}

// Keyword-based smart reply engine
function getSmartReply(msg: string): string {
  const m = msg.toLowerCase();
  if (/flight|charter|jet|fly|depart|arrival|route|aircraft|plane/.test(m))
    return 'I can arrange a private charter for that route right away. Could you confirm your departure city, destination, and preferred date? I\'ll have availability and pricing back to you within minutes.';
  if (/hotel|villa|suite|stay|accommodation|room|resort/.test(m))
    return 'Excellent choice. I have access to exclusive rates and suite upgrades at our partner properties worldwide. Share your destination and dates and I\'ll prepare a curated shortlist.';
  if (/transfer|car|pickup|driver|limousine|chauffeur|ride/.test(m))
    return 'Your private transfer will be arranged from door to tarmac — Mercedes S-Class, Rolls-Royce, or helicopter, whichever you prefer. Please share your address and desired pickup time.';
  if (/restaurant|dinner|lunch|dining|table|reservation|chef|food/.test(m))
    return 'I have direct lines to maitre d\'s at over 200 Michelin-starred restaurants. Which destination, date and party size should I book for?';
  if (/event|ticket|concert|formula|monaco|grand prix|opera|festival|cannes/.test(m))
    return 'VIP access and hospitality packages for that event can be arranged. Shall I check current availability and pricing for you?';
  if (/yacht|boat|cruise|sail|sea/.test(m))
    return 'We work with the finest charter yachts across the Mediterranean and Caribbean. I\'ll need your preferred dates, number of guests, and departure port to proceed.';
  if (/price|cost|how much|quote|budget/.test(m))
    return 'Pricing depends on routing, aircraft type, and availability. I can prepare a bespoke quote within 15 minutes — please share your trip details and I\'ll get right on it.';
  if (/urgent|now|asap|immediately|today/.test(m))
    return 'Understood — I\'m escalating this to an available travel director right now. You will receive a call within 10 minutes. Is there a preferred number?';
  if (/thank|thanks|merci|gracias|danke/.test(m))
    return 'It\'s my pleasure. Is there anything else I can arrange for you today?';
  return 'Thank you — I\'ve noted your request and a travel director will confirm all details within 15 minutes. For urgent matters, call +44 123 456 7890.';
}

const QUICK_ACTIONS = ['Book a Charter', 'Arrange Transfer', 'Reserve Restaurant', 'Urgent Request'];

export default function ConciergeWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      from: 'bot',
      text: "Hello. I'm your personal AeroVoyage AI concierge — on call 24 / 7. Tell me what you need and I'll handle every detail.",
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(1);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open, typing]);

  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  const send = (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setMessages((prev) => [...prev, { id: Date.now().toString(), from: 'user', text: msg }]);
    setInput('');
    setTyping(true);

    const delay = 900 + Math.random() * 700;
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), from: 'bot', text: getSmartReply(msg) },
      ]);
      setTyping(false);
    }, delay);
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') send();
  };

  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col items-end gap-3 pointer-events-none">
      {/* ── Chat panel ─────────────────────────────────────────────────────── */}
      {open && (
        <div
          className="pointer-events-auto w-[340px] bg-white rounded-[28px] overflow-hidden flex flex-col border border-[#E8E3DA]"
          style={{ height: 510, boxShadow: '0 25px 60px rgba(0,0,0,0.18)' }}
        >
          {/* Header */}
          <div className="bg-[#1b1c1c] px-5 py-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-[#9F7540] flex items-center justify-center shrink-0">
                  <Plane size={14} className="text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#1b1c1c]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p
                    className="text-white text-sm font-bold leading-snug"
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  >
                    AeroVoyage Concierge
                  </p>
                  {/* AI badge */}
                  <span
                    className="inline-flex items-center gap-1 bg-[#9F7540]/25 rounded-full px-1.5 py-0.5"
                  >
                    <Zap size={8} className="text-[#efbe7d]" />
                    <span className="text-[#efbe7d] text-[9px] font-bold tracking-wide uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>AI</span>
                  </span>
                </div>
                <p
                  className="text-white/50 text-[11px] mt-0.5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Always on · replies in seconds
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="tel:+441234567890"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
                title="Call concierge"
              >
                <Phone size={12} className="text-white" />
              </a>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
              >
                <X size={14} className="text-white" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f5f3f3] scrollbar-hidden">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.from === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-[#9F7540] flex items-center justify-center shrink-0 mb-0.5">
                    <Sparkles size={9} className="text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[220px] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.from === 'user'
                      ? 'bg-[#1b1c1c] text-white rounded-br-sm'
                      : 'bg-white text-[#1b1c1c] shadow-sm rounded-bl-sm'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex items-end gap-2">
                <div className="w-6 h-6 rounded-full bg-[#9F7540] flex items-center justify-center shrink-0">
                  <Sparkles size={9} className="text-white" />
                </div>
                <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex flex-col gap-1.5">
                  <div className="flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[#9F7540]/60 animate-bounce"
                        style={{ animationDelay: `${i * 0.18}s` }}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-[#a0a0a0]" style={{ fontFamily: 'Inter, sans-serif' }}>AI is processing…</p>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick actions */}
          <div className="px-3 py-2.5 flex gap-2 overflow-x-auto scrollbar-hidden bg-white border-t border-[#f0ebe5] shrink-0">
            {QUICK_ACTIONS.map((a) => (
              <button
                key={a}
                onClick={() => send(a)}
                className="shrink-0 text-[11px] font-semibold bg-[#f5f3f3] text-[#444748] px-3 py-1.5 rounded-full border border-[#E8E3DA] hover:bg-[#9F7540]/10 hover:text-[#9F7540] hover:border-[#9F7540]/30 transition-all whitespace-nowrap"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {a}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 bg-white flex items-center gap-2 border-t border-[#f0ebe5] shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Tell me what you need…"
              className="flex-1 bg-[#f5f3f3] rounded-2xl px-4 py-2.5 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]/30 border border-[#E8E3DA]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim()}
              className="w-9 h-9 rounded-full bg-[#9F7540] flex items-center justify-center disabled:opacity-40 hover:bg-[#8a6535] transition-all shrink-0"
            >
              <Send size={13} className="text-white" />
            </button>
          </div>
        </div>
      )}

      {/* ── Floating button ────────────────────────────────────────────────── */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto w-14 h-14 rounded-full bg-[#1b1c1c] flex items-center justify-center hover:bg-[#9F7540] transition-all duration-300 relative"
        style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.25)' }}
        aria-label="Open concierge chat"
      >
        {open ? (
          <X size={20} className="text-white" />
        ) : (
          <Sparkles size={20} className="text-white" />
        )}

        {/* Unread badge */}
        {!open && unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#9F7540] border-2 border-white flex items-center justify-center">
            <span className="text-white text-[9px] font-bold">{unread}</span>
          </span>
        )}

        {/* Online pulse */}
        {!open && (
          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-white" />
        )}
      </button>
    </div>
  );
}
