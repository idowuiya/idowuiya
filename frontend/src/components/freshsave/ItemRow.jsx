import React from 'react';
import FoodIcon from './FoodIcon';
import ItemActions from './ItemActions';
import { getDaysUntilExpiry, getExpiryLabel, getFreshnessPercent, getFreshnessColor } from '../../utils/freshness';
import { useTranslation } from '../../i18n/LanguageContext';

const getLabelTone = (days) => {
  if (days < 0) return 'text-rose-400';
  if (days <= 0) return 'text-orange-300';
  if (days <= 3) return 'text-amber-300';
  return 'text-emerald-300';
};

const ItemRow = ({ item, onUse, onDiscard, onDelete }) => {
  const { t } = useTranslation();
  const days = getDaysUntilExpiry(item.expirationDate);
  const label = getExpiryLabel(item.expirationDate, t);
  const percent = getFreshnessPercent(item.addedDate, item.expirationDate);
  const color = getFreshnessColor(percent);
  const labelTone = getLabelTone(days);

  return (
    <div className="group flex items-center gap-4 p-3 rounded-xl border border-emerald-900/40 bg-emerald-950/30 hover:bg-emerald-950/50 hover:border-emerald-700/40 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-emerald-900/40 border border-emerald-700/30 flex items-center justify-center text-emerald-300 shrink-0">
        <FoodIcon name={item.icon} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-emerald-50 truncate">{item.name}</div>
            <div className="text-xs text-emerald-200/50">{item.quantity}</div>
          </div>
          <div className={`text-xs font-medium ${labelTone} whitespace-nowrap`}>{label}</div>
        </div>

        <div className="mt-2 h-1.5 w-full rounded-full bg-emerald-900/60 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${percent}%`, backgroundColor: color }}
          />
        </div>
      </div>

      <ItemActions id={item.id} onUse={onUse} onDiscard={onDiscard} onDelete={onDelete} />
    </div>
  );
};

export default ItemRow;
