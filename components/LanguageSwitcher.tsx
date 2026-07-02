'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const languages = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const switchLocale = (newLocale: string) => {
    setOpen(false);
    router.push(pathname, { locale: newLocale });
  };

  const current = languages.find((l) => l.code === locale) ?? languages[0];

  if (compact) {
    return (
      <div className="flex flex-col gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => switchLocale(lang.code)}
            className={cn(
              'flex items-center gap-3 px-5 py-3 rounded-2xl text-base font-medium transition-all text-left',
              locale === lang.code
                ? 'bg-[#1b1c1c] text-white'
                : 'text-[#1b1c1c] hover:bg-[#efeded]'
            )}
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <span className="text-xl">{lang.flag}</span>
            {lang.label}
            {locale === lang.code && <Check size={14} className="ml-auto" />}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-[#efeded] transition-all text-[#444748] hover:text-[#1b1c1c]"
        aria-label="Change language"
      >
        <Globe size={14} />
        <span className="text-sm font-medium uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
          {current.code}
        </span>
        <ChevronDown size={12} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-[#E8E3DA] overflow-hidden z-50 min-w-[160px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => switchLocale(lang.code)}
              className={cn(
                'flex items-center gap-3 w-full px-4 py-3 text-sm transition-all',
                locale === lang.code
                  ? 'bg-[#f5f3f3] text-[#1b1c1c] font-semibold'
                  : 'text-[#444748] hover:bg-[#f5f3f3] hover:text-[#1b1c1c]'
              )}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <span className="text-base">{lang.flag}</span>
              <span className="flex-1 text-left">{lang.label}</span>
              {locale === lang.code && <Check size={12} className="text-[#9F7540]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
