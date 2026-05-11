// Common helpers for the FreshSave pages
import React from 'react';

export const Card = ({ className = '', children }) => (
  <div className={`bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-5 mb-4 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, action }) => (
  <div className="text-[13px] font-bold text-[var(--fs-text)] mb-3.5 flex items-center justify-between">
    <span>{children}</span>
    {action}
  </div>
);

export const KpiBox = ({ label, value, sub, tone = 'green' }) => {
  const colors = {
    green: 'text-[var(--fs-green)]',
    amber: 'text-[var(--fs-amber)]',
    red: 'text-[var(--fs-red)]',
    blue: 'text-[var(--fs-blue)]',
  };
  const subColors = {
    up: 'text-[var(--fs-green)]',
    warn: 'text-[var(--fs-amber)]',
    bad: 'text-[var(--fs-red)]',
    muted: 'text-[var(--fs-muted)]',
  };
  return (
    <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-[1.1rem]">
      <div className="text-[10px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider mb-2">{label}</div>
      <div className={`text-[26px] font-extrabold ${colors[tone]}`}>{value}</div>
      {sub && <div className={`text-[11px] mt-1 ${subColors[sub.tone] || subColors.muted}`}>{sub.text}</div>}
    </div>
  );
};

export const CategoryChip = ({ cat, label }) => {
  const colors = {
    Produce: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    Dairy: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
    Meat: 'bg-red-500/15 text-red-400 border-red-500/25',
    Bakery: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    Pantry: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
    Frozen: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
    Beverage: 'bg-orange-500/15 text-orange-400 border-orange-500/25',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border ${colors[cat] || colors.Pantry}`}>
      {label || cat}
    </span>
  );
};

export const ExpiryPill = ({ status, children }) => {
  const colors = {
    urgent: 'bg-[var(--fs-red-bg)] text-[var(--fs-red)] border-[var(--fs-red-border)]',
    soon: 'bg-[var(--fs-amber-bg)] text-[var(--fs-amber)] border-[var(--fs-amber-border)]',
    good: 'bg-[var(--fs-green-bg)] text-[var(--fs-green)] border-[var(--fs-green-border)]',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap ${colors[status]}`}>
      {children}
    </span>
  );
};

const STATUS_DOT_BG = { urgent: 'bg-[var(--fs-red)] fs-tl-red', soon: 'bg-[var(--fs-amber)]', good: 'bg-[var(--fs-green)]' };
const STATUS_DOT_SHADOW = {
  urgent: '0 0 6px var(--fs-red)',
  soon: '0 0 6px var(--fs-amber)',
  good: '0 0 6px var(--fs-green)',
};

export const TrafficDot = ({ status }) => (
  <div
    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${STATUS_DOT_BG[status] || STATUS_DOT_BG.good}`}
    style={{ boxShadow: STATUS_DOT_SHADOW[status] || STATUS_DOT_SHADOW.good }}
  />
);

export const TbButton = ({ variant = 'ghost', children, onClick, type = 'button' }) => {
  const styles = {
    primary: 'bg-[var(--fs-green)] text-[#0A1A0A] hover:bg-[#16A34A]',
    ghost: 'bg-[var(--fs-surface2)] border border-[var(--fs-border)] text-[var(--fs-muted)] hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)]',
  };
  return (
    <button type={type} onClick={onClick} className={`px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-colors whitespace-nowrap ${styles[variant]}`}>
      {children}
    </button>
  );
};
