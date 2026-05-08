import React from 'react';
import { Leaf, Clock, AlertTriangle, Trash2 } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

const StatBox = ({ icon: Icon, label, value, color, bg, border }) => (
  <div className={`relative overflow-hidden rounded-xl border ${border} ${bg} p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30`}>
    <div className="flex items-start justify-between">
      <div>
        <div className={`text-3xl font-semibold ${color}`}>{value}</div>
        <div className="text-xs text-emerald-100/60 mt-1 uppercase tracking-wide">{label}</div>
      </div>
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bg} border ${border}`}>
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
    </div>
  </div>
);

const StatsRow = ({ stats }) => {
  const { t } = useTranslation();
  const items = [
    { key: 'fresh', label: t('statFresh'), value: stats.fresh, icon: Leaf, color: 'text-emerald-400', bg: 'bg-emerald-950/50', border: 'border-emerald-700/40' },
    { key: 'expiring', label: t('statExpiring'), value: stats.expiring, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-950/30', border: 'border-amber-700/30' },
    { key: 'use-today', label: t('statUseToday'), value: stats.useToday, icon: AlertTriangle, color: 'text-orange-400', bg: 'bg-orange-950/30', border: 'border-orange-700/30' },
    { key: 'wasted', label: t('statWasted'), value: stats.wasted, icon: Trash2, color: 'text-rose-400', bg: 'bg-rose-950/30', border: 'border-rose-700/30' },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-6 mt-6 max-w-6xl mx-auto">
      {items.map((it) => (
        <StatBox key={it.key} {...it} />
      ))}
    </div>
  );
};

export default StatsRow;
