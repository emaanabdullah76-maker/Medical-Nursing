import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switch"
      dir="ltr"
      className={`inline-flex items-center p-0.5 rounded-full bg-surface-container-low border border-outline-variant shrink-0 whitespace-nowrap ${className}`}
    >
      <button
        type="button"
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 min-h-[28px] rounded-full text-[11px] font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
          lang === 'en'
            ? 'bg-[#006A5B] text-white shadow-xs'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={lang === 'ku'}
        onClick={() => setLang('ku')}
        className={`px-2.5 py-1 min-h-[28px] rounded-full text-[12px] font-bold font-['Noto_Sans_Arabic',sans-serif] transition-colors whitespace-nowrap shrink-0 ${
          lang === 'ku'
            ? 'bg-[#006A5B] text-white shadow-xs'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        کوردی
      </button>
    </div>
  );
}
