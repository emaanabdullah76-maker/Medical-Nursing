import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  MEDICAL_TRANSLATIONS,
  type AppLang,
  type MedicalTranslations,
} from '../i18n/medicalTranslations';

const LANG_STORAGE_KEY = 'app_lang';

interface LanguageContextValue {
  lang: AppLang;
  isRtl: boolean;
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
  t: MedicalTranslations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): AppLang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ku' ? 'ku' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLang>(() => readStoredLang());

  const setLang = useCallback((next: AppLang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: AppLang = prev === 'en' ? 'ku' : 'en';
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'ku' ? 'ckb' : 'en';
      document.documentElement.dir = lang === 'ku' ? 'rtl' : 'ltr';
    }
  }, [lang]);

  const isRtl = lang === 'ku';
  const t = MEDICAL_TRANSLATIONS[lang];

  return (
    <LanguageContext.Provider value={{ lang, isRtl, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
