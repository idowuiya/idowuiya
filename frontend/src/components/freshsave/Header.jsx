import React from 'react';
import { Leaf, Sparkles, TrendingUp } from 'lucide-react';
import LanguageToggle from './LanguageToggle';
import { useTranslation } from '../../i18n/LanguageContext';

const formatCurrency = (n, lang) => {
  try {
    return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(n);
  } catch (e) {
    return `€${n.toFixed(2)}`;
  }
};

const Header = ({ weekSaved }) => {
  const { t, lang } = useTranslation();
  return (
    <header className="px-6 pt-8 pb-6 border-b border-emerald-900/40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 border border-emerald-600/40 flex items-center justify-center shrink-0">
            <Leaf className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-emerald-50">
                {t('appTitle')} <span className="text-emerald-400">v3</span>
              </h1>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> {t('proLabel')}
              </span>
            </div>
            <p className="text-sm text-emerald-200/60 mt-0.5">{t('appSubtitle')}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/60 border border-emerald-700/40">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <div className="text-sm">
              <span className="text-emerald-200/70">{t('thisWeek')} </span>
              <span className="font-semibold text-emerald-300">{formatCurrency(weekSaved, lang)} {t('saved')}</span>
            </div>
          </div>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
