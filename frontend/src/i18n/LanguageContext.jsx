import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations, SUPPORTED_LANGS, DEFAULT_LANG } from './translations';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const LANG_KEY = 'freshsave_lang_v1';

const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (k) => k,
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    const stored = loadFromStorage(LANG_KEY, null);
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
    // Default to German for freshsave.de; user can switch to EN via toggle
    return DEFAULT_LANG;
  });

  useEffect(() => { saveToStorage(LANG_KEY, lang); }, [lang]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const value = useMemo(() => {
    const dict = translations[lang] || translations[DEFAULT_LANG];
    const t = (key, ...args) => {
      const val = dict[key];
      if (typeof val === 'function') return val(...args);
      if (val === undefined) return key;
      return val;
    };
    return { lang, setLang: setLangState, t, dict };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useTranslation = () => useContext(LanguageContext);
