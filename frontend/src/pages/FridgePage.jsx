import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { Card, CardTitle, CategoryChip, ExpiryPill, TrafficDot, TbButton } from '../components/freshsave/ui';
import { expiryStatus, expiryLabel, freshnessScore, freshnessColor, daysLeft, guessEmoji } from '../utils/freshness';

const CATS = ['Produce', 'Dairy', 'Meat', 'Bakery', 'Pantry', 'Frozen', 'Beverage'];

const FilterChip = ({ active, tone = 'green', onClick, children }) => {
  const tones = {
    green: active ? 'bg-[var(--fs-green-bg)] border-[var(--fs-green-border)] text-[var(--fs-green)]' : '',
    red: active ? 'bg-[var(--fs-red-bg)] border-[var(--fs-red-border)] text-[var(--fs-red)]' : '',
    amber: active ? 'bg-[var(--fs-amber-bg)] border-[var(--fs-amber-border)] text-[var(--fs-amber)]' : '',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 text-[11px] font-medium border rounded-full cursor-pointer transition-colors whitespace-nowrap ${active ? tones[tone] : 'bg-[var(--fs-surface)] border-[var(--fs-border)] text-[var(--fs-muted)] hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)]'}`}
    >
      {children}
    </button>
  );
};

const FridgePage = ({ search, externalSearch }) => {
  const { t } = useTranslation();
  const { state, setState } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [filters, setFilters] = useState({ urgent: false, soon: false, produce: false, dairy: false, meat: false });
  const [form, setForm] = useState({ name: '', qtyNum: '', qtyUnit: '', cat: 'Produce', expiry: '' });
  const [localSearch, setLocalSearch] = useState('');
  const q = (search || externalSearch || localSearch || '').toLowerCase();

  const toggleF = (k) => setFilters((s) => ({ ...s, [k]: !s[k] }));

  let list = [...state.fridge].sort((a, b) => daysLeft(a.expiry) - daysLeft(b.expiry));
  if (q) list = list.filter((f) => f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q));
  if (filters.urgent) list = list.filter((f) => expiryStatus(f.expiry) === 'urgent');
  if (filters.soon) list = list.filter((f) => ['urgent', 'soon'].includes(expiryStatus(f.expiry)));
  if (filters.produce) list = list.filter((f) => f.cat === 'Produce');
  if (filters.dairy) list = list.filter((f) => f.cat === 'Dairy');
  if (filters.meat) list = list.filter((f) => f.cat === 'Meat');

  const updateFridge = (updater) => setState((s) => ({ ...s, fridge: updater(s.fridge) }));

  const changeQty = (id, delta) => {
    const f = state.fridge.find((x) => x.id === id);
    if (!f) return;
    const newQ = Math.max(0, parseFloat((f.qtyNum + delta).toFixed(2)));
    if (newQ === 0) {
      if (window.confirm(t('qty0Confirm'))) updateFridge((arr) => arr.filter((x) => x.id !== id));
      return;
    }
    updateFridge((arr) => arr.map((x) => (x.id === id ? { ...x, qtyNum: newQ } : x)));
  };

  const setQty = (id, val) => {
    const n = parseFloat(val);
    if (!isNaN(n) && n >= 0) updateFridge((arr) => arr.map((x) => (x.id === id ? { ...x, qtyNum: n } : x)));
  };

  const removeItem = (id) => updateFridge((arr) => arr.filter((x) => x.id !== id));

  const markUsed = (id) => {
    const f = state.fridge.find((x) => x.id === id);
    if (f) addNotification('success', '✅', `${f.emoji} ${f.name} ${t('itemUsedTitle')}`, t('itemUsedBody'));
    removeItem(id);
  };

  const markWasted = (id) => {
    const f = state.fridge.find((x) => x.id === id);
    if (f) {
      setState((s) => ({
        ...s,
        fridge: s.fridge.filter((x) => x.id !== id),
        wasteLog: [{ emoji: f.emoji, name: f.name, time: t('justNow') }, ...s.wasteLog],
        wastedCount: s.wastedCount + 1,
        notifications: [{ id: `n${Date.now()}`, type: 'danger', icon: '🗑', title: `${f.emoji} ${f.name} ${t('itemWastedTitle')}`, body: t('itemWastedBody'), time: t('justNow'), unread: true }, ...s.notifications],
      }));
    }
  };

  const addNotification = (type, icon, title, body) => {
    setState((s) => ({
      ...s,
      notifications: [{ id: `n${Date.now()}`, type, icon, title, body, time: t('justNow'), unread: true }, ...s.notifications],
    }));
  };

  const submitAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.expiry) return;
    const qN = parseFloat(form.qtyNum) || 1;
    const qU = form.qtyUnit.trim() || 'pcs';
    const days = Math.max(daysLeft(form.expiry), 1);
    updateFridge((arr) => [...arr, { id: Date.now(), name: form.name.trim(), qtyNum: qN, qtyUnit: qU, cat: form.cat, expiry: form.expiry, emoji: guessEmoji(form.name), maxDays: days }]);
    setForm({ name: '', qtyNum: '', qtyUnit: '', cat: 'Produce', expiry: '' });
    setShowAdd(false);
  };

  const inputCls = 'px-2.5 py-2 text-[13px] bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[10px] text-[var(--fs-text)] focus:outline-none focus:border-[var(--fs-green)]';

  return (
    <div className="p-6">
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-5">
        <h2 className="text-lg font-bold">{t('fridgeTitle')}</h2>
        <div className="flex gap-2">
          <TbButton onClick={() => setShowAdd((s) => !s)}>{t('addManually')}</TbButton>
        </div>
      </div>

      {showAdd && (
        <form onSubmit={submitAdd} className="bg-[var(--fs-surface)] border border-[var(--fs-green-border)] rounded-[14px] p-4 mb-4 flex flex-wrap gap-2.5 items-end">
          <div className="flex flex-col gap-1"><label className="text-[10px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider">{t('fItemName')}</label><input className={`${inputCls} w-[150px]`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t('fItemNamePh')} /></div>
          <div className="flex flex-col gap-1"><label className="text-[10px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider">{t('fQty')}</label><input className={`${inputCls} w-[70px] fs-no-spin`} type="number" step="0.1" min="0" value={form.qtyNum} onChange={(e) => setForm({ ...form, qtyNum: e.target.value })} placeholder="1" /></div>
          <div className="flex flex-col gap-1"><label className="text-[10px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider">{t('fUnit')}</label><input className={`${inputCls} w-[80px]`} value={form.qtyUnit} onChange={(e) => setForm({ ...form, qtyUnit: e.target.value })} placeholder={t('fUnitPh')} /></div>
          <div className="flex flex-col gap-1"><label className="text-[10px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider">{t('fCat')}</label><select className={inputCls} value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="flex flex-col gap-1"><label className="text-[10px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider">{t('fExpiry')}</label><input className={`${inputCls} w-[150px]`} type="date" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} /></div>
          <button type="submit" className="px-4 py-2 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-bold hover:bg-[#16A34A]">{t('addItemBtn')}</button>
          <button type="button" onClick={() => setShowAdd(false)} className="px-3.5 py-2 border border-[var(--fs-border)] rounded-[10px] text-[13px] text-[var(--fs-muted)] hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)]">{t('cancel')}</button>
        </form>
      )}

      {/* Controls */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <div className="flex items-center gap-2 bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[10px] px-3 py-2 flex-1 min-w-[180px]">
          <span className="text-[var(--fs-muted2)] text-xs">🔍</span>
          <input value={localSearch} onChange={(e) => setLocalSearch(e.target.value)} placeholder={t('searchFridge')} className="bg-transparent border-none text-[13px] text-[var(--fs-text)] outline-none flex-1 placeholder:text-[var(--fs-muted2)]" />
        </div>
        <FilterChip active={filters.urgent} tone="red" onClick={() => toggleF('urgent')}>{t('filterUseToday')}</FilterChip>
        <FilterChip active={filters.soon} tone="amber" onClick={() => toggleF('soon')}>{t('filterExpiring')}</FilterChip>
        <FilterChip active={filters.produce} onClick={() => toggleF('produce')}>{t('filterProduce')}</FilterChip>
        <FilterChip active={filters.dairy} onClick={() => toggleF('dairy')}>{t('filterDairy')}</FilterChip>
        <FilterChip active={filters.meat} onClick={() => toggleF('meat')}>{t('filterMeat')}</FilterChip>
      </div>

      {/* List */}
      <div className="flex flex-col gap-2">
        {list.length === 0 ? (
          <div className="text-center py-12 text-[var(--fs-muted)] text-sm">{t('noItemsMatch')}</div>
        ) : (
          list.map((f) => {
            const s = expiryStatus(f.expiry);
            const score = freshnessScore(f);
            const color = freshnessColor(score);
            return (
              <div key={f.id} className={`relative bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] px-4 py-3.5 flex items-center gap-3 hover:border-[var(--fs-border2)] hover:bg-[var(--fs-surface2)] transition-colors`}>
                <div className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-[3px] ${s === 'urgent' ? 'bg-[var(--fs-red)]' : s === 'soon' ? 'bg-[var(--fs-amber)]' : 'bg-[var(--fs-green)]'}`} />
                <TrafficDot status={s} />
                <div className="text-2xl w-[34px] text-center flex-shrink-0">{f.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold mb-1">{f.name}</div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <CategoryChip cat={f.cat} label={t(`cat${f.cat}`) || f.cat} />
                    <ExpiryPill status={s}>{expiryLabel(f.expiry, t)}</ExpiryPill>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <div className="flex-1 max-w-[100px] h-1 bg-[var(--fs-surface3)] rounded-sm overflow-hidden"><div className="h-full transition-all duration-500" style={{ width: `${score}%`, background: color }} /></div>
                    <span className="text-[10px] font-semibold font-mono" style={{ color }}>{score}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <div className="flex items-center bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[7px] overflow-hidden">
                    <button onClick={() => changeQty(f.id, -1)} className="w-[26px] h-[26px] text-[var(--fs-muted)] hover:bg-[var(--fs-surface3)] hover:text-[var(--fs-text)] text-base font-bold">−</button>
                    <input type="number" min="0" value={f.qtyNum} onChange={(e) => setQty(f.id, e.target.value)} className="w-[44px] text-center text-xs font-semibold font-mono bg-transparent border-none outline-none text-[var(--fs-text)] fs-no-spin py-1" />
                    <span className="text-[10px] text-[var(--fs-muted)] pr-1.5 whitespace-nowrap">{f.qtyUnit}</span>
                    <button onClick={() => changeQty(f.id, 1)} className="w-[26px] h-[26px] text-[var(--fs-muted)] hover:bg-[var(--fs-surface3)] hover:text-[var(--fs-text)] text-base font-bold">+</button>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => markUsed(f.id)} title={t('markUsedTitle')} className="w-7 h-7 rounded-[7px] border border-[var(--fs-border)] bg-[var(--fs-surface2)] hover:border-[var(--fs-green-border)] hover:bg-[var(--fs-green-bg)] hover:text-[var(--fs-green)] flex items-center justify-center text-xs transition-colors">✓</button>
                    <button onClick={() => markWasted(f.id)} title={t('markWastedTitle')} className="w-7 h-7 rounded-[7px] border border-[var(--fs-border)] bg-[var(--fs-surface2)] hover:border-[var(--fs-red-border)] hover:bg-[var(--fs-red-bg)] hover:text-[var(--fs-red)] flex items-center justify-center text-xs transition-colors">🗑</button>
                    <button onClick={() => removeItem(f.id)} title={t('removeTitle')} className="w-7 h-7 rounded-[7px] border border-[var(--fs-border)] bg-[var(--fs-surface2)] hover:border-[var(--fs-border2)] flex items-center justify-center text-xs transition-colors">✕</button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default FridgePage;
