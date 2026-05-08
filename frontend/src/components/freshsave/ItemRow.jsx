import React from 'react';
import { Check, Trash2, X } from 'lucide-react';
import FoodIcon from './FoodIcon';
import { getDaysUntilExpiry, getExpiryLabel, getFreshnessPercent, getFreshnessColor } from '../../utils/freshness';

const ItemRow = ({ item, onUse, onDiscard, onDelete }) => {
  const days = getDaysUntilExpiry(item.expirationDate);
  const label = getExpiryLabel(item.expirationDate);
  const percent = getFreshnessPercent(item.addedDate, item.expirationDate);
  const color = getFreshnessColor(percent);

  const labelTone =
    days < 0 ? 'text-rose-400' : days <= 0 ? 'text-orange-300' : days <= 3 ? 'text-amber-300' : 'text-emerald-300';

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

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={() => onUse(item.id)}
          title="Mark as used"
          className="w-9 h-9 rounded-lg flex items-center justify-center bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-600/30 hover:border-emerald-500/60 text-emerald-300 transition-colors"
        >
          <Check className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDiscard(item.id)}
          title="Discard (wasted)"
          className="w-9 h-9 rounded-lg flex items-center justify-center bg-amber-500/10 hover:bg-amber-500/20 border border-amber-600/30 hover:border-amber-500/60 text-amber-300 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(item.id)}
          title="Delete"
          className="w-9 h-9 rounded-lg flex items-center justify-center bg-rose-500/10 hover:bg-rose-500/20 border border-rose-600/30 hover:border-rose-500/60 text-rose-300 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ItemRow;
