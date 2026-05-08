import React from 'react';
import { Zap, X } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

const UseFirstAlert = ({ items, onDismiss }) => {
  const { t } = useTranslation();
  if (!items || items.length === 0) return null;
  const names = items.slice(0, 3).map((i) => i.name);

  return (
    <div className="px-6 mt-5 max-w-6xl mx-auto">
      <div className="relative flex items-center gap-3 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-950/60 via-amber-900/20 to-emerald-950/40 px-4 py-3">
        <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-amber-300" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-amber-200">{t('useFirstTitle')}</div>
          <div className="text-sm text-amber-100/80 truncate">
            {names.join(', ')} — {t('useFirstDesc')}
          </div>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {names.map((n) => (
            <span key={n} className="text-xs px-2 py-1 rounded-md bg-amber-500/15 border border-amber-400/30 text-amber-200">{n}</span>
          ))}
        </div>
        <button
          onClick={onDismiss}
          aria-label={t('dismiss')}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-amber-200/70 hover:text-amber-100 hover:bg-amber-500/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default UseFirstAlert;
