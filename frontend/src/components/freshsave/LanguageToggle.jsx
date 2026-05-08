import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';

const options = [
  { code: 'de', label: 'DE', flag: '🇩🇪' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
];

const LanguageToggle = () => {
  const { lang, setLang } = useTranslation();
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center p-1 rounded-lg bg-emerald-950/60 border border-emerald-800/50"
    >
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide transition-colors ${
              active
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
                : 'text-emerald-200/60 hover:text-emerald-200 border border-transparent'
            }`}
          >
            <span className="mr-1" aria-hidden="true">{opt.flag}</span>{opt.label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
