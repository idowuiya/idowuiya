import React from 'react';
import { CategoryChip, ExpiryPill, TrafficDot } from './ui';
import { expiryStatus, expiryLabel, freshnessScore, freshnessColor } from '../../utils/freshness';

const STATUS_STRIPE = {
  urgent: 'bg-[var(--fs-red)]',
  soon: 'bg-[var(--fs-amber)]',
  good: 'bg-[var(--fs-green)]',
};
const getStripeClass = (status) => STATUS_STRIPE[status] || STATUS_STRIPE.good;

const FridgeItemRow = ({ item, t, onChangeQty, onSetQty, onUse, onWaste, onRemove }) => {
  const status = expiryStatus(item.expiry);
  const score = freshnessScore(item);
  const color = freshnessColor(score);
  const stripeColor = getStripeClass(status);

  return (
    <div className="relative bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] px-4 py-3.5 flex items-center gap-3 hover:border-[var(--fs-border2)] hover:bg-[var(--fs-surface2)] transition-colors">
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-[3px] ${stripeColor}`} />
      <TrafficDot status={status} />
      <div className="text-2xl w-[34px] text-center flex-shrink-0">{item.emoji}</div>

      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold mb-1">{item.name}</div>
        <div className="flex items-center gap-2 flex-wrap">
          <CategoryChip cat={item.cat} label={t(`cat${item.cat}`) || item.cat} />
          <ExpiryPill status={status}>{expiryLabel(item.expiry, t)}</ExpiryPill>
        </div>
        <div className="flex items-center gap-1.5 mt-1.5">
          <div className="flex-1 max-w-[100px] h-1 bg-[var(--fs-surface3)] rounded-sm overflow-hidden">
            <div className="h-full transition-all duration-500" style={{ width: `${score}%`, background: color }} />
          </div>
          <span className="text-[10px] font-semibold font-mono" style={{ color }}>{score}</span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <div className="flex items-center bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[7px] overflow-hidden">
          <button onClick={() => onChangeQty(item.id, -1)} className="w-[26px] h-[26px] text-[var(--fs-muted)] hover:bg-[var(--fs-surface3)] hover:text-[var(--fs-text)] text-base font-bold">−</button>
          <input
            type="number"
            min="0"
            value={item.qtyNum}
            onChange={(e) => onSetQty(item.id, e.target.value)}
            className="w-[44px] text-center text-xs font-semibold font-mono bg-transparent border-none outline-none text-[var(--fs-text)] fs-no-spin py-1"
          />
          <span className="text-[10px] text-[var(--fs-muted)] pr-1.5 whitespace-nowrap">{item.qtyUnit}</span>
          <button onClick={() => onChangeQty(item.id, 1)} className="w-[26px] h-[26px] text-[var(--fs-muted)] hover:bg-[var(--fs-surface3)] hover:text-[var(--fs-text)] text-base font-bold">+</button>
        </div>
        <div className="flex gap-1">
          <button onClick={() => onUse(item.id)} title={t('markUsedTitle')} className="w-7 h-7 rounded-[7px] border border-[var(--fs-border)] bg-[var(--fs-surface2)] hover:border-[var(--fs-green-border)] hover:bg-[var(--fs-green-bg)] hover:text-[var(--fs-green)] flex items-center justify-center text-xs transition-colors">✓</button>
          <button onClick={() => onWaste(item.id)} title={t('markWastedTitle')} className="w-7 h-7 rounded-[7px] border border-[var(--fs-border)] bg-[var(--fs-surface2)] hover:border-[var(--fs-red-border)] hover:bg-[var(--fs-red-bg)] hover:text-[var(--fs-red)] flex items-center justify-center text-xs transition-colors">🗑</button>
          <button onClick={() => onRemove(item.id)} title={t('removeTitle')} className="w-7 h-7 rounded-[7px] border border-[var(--fs-border)] bg-[var(--fs-surface2)] hover:border-[var(--fs-border2)] flex items-center justify-center text-xs transition-colors">✕</button>
        </div>
      </div>
    </div>
  );
};

export default FridgeItemRow;
