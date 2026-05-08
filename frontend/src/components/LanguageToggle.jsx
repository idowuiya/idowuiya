import React from 'react';
import { useTranslation } from '../i18n/LanguageContext';

const options = [
  { code: 'de', label: 'DE', flag: '🇩🇪' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
];

const LanguageToggle = () => {
  const { lang, setLang } = useTranslation();
  return (
    <div className="inline-flex items-center p-1 rounded-lg bg-[var(--fs-surface2)] border border-[var(--fs-border)]">
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide transition-colors ${
              active ? 'bg-[var(--fs-green-bg)] text-[var(--fs-green)] border border-[var(--fs-green-border)]' : 'text-[var(--fs-muted)] hover:text-[var(--fs-text)] border border-transparent'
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
