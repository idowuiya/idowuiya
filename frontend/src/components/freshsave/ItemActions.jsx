import React from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

const ItemActions = ({ id, onUse, onDiscard, onDelete }) => {
  const { t } = useTranslation();
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        onClick={() => onUse(id)}
        title={t('markUsed')}
        aria-label={t('markUsed')}
        className="w-9 h-9 rounded-lg flex items-center justify-center bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-600/30 hover:border-emerald-500/60 text-emerald-300 transition-colors"
      >
        <Check className="w-4 h-4" />
      </button>
      <button
        onClick={() => onDiscard(id)}
        title={t('discardWasted')}
        aria-label={t('discardWasted')}
        className="w-9 h-9 rounded-lg flex items-center justify-center bg-amber-500/10 hover:bg-amber-500/20 border border-amber-600/30 hover:border-amber-500/60 text-amber-300 transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
      <button
        onClick={() => onDelete(id)}
        title={t('delete')}
        aria-label={t('delete')}
        className="w-9 h-9 rounded-lg flex items-center justify-center bg-rose-500/10 hover:bg-rose-500/20 border border-rose-600/30 hover:border-rose-500/60 text-rose-300 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ItemActions;
