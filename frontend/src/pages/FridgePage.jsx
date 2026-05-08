import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { TbButton } from '../components/freshsave/ui';
import FridgeItemRow from '../components/freshsave/FridgeItemRow';
import { expiryStatus, daysLeft, guessEmoji } from '../utils/freshness';
import { useFridgeActions } from '../hooks/useFridgeActions';

const CATS = ['Produce', 'Dairy', 'Meat', 'Bakery', 'Pantry', 'Frozen', 'Beverage'];

const filterToneClass = (active, tone) => {
  if (!active) return 'bg-[var(--fs-surface)] border-[var(--fs-border)] text-[var(--fs-muted)] hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)]';
  const tones = {
    green: 'bg-[var(--fs-green-bg)] border-[var(--fs-green-border)] text-[var(--fs-green)]',
    red: 'bg-[var(--fs-red-bg)] border-[var(--fs-red-border)] text-[var(--fs-red)]',
    amber: 'bg-[var(--fs-amber-bg)] border-[var(--fs-amber-border)] text-[var(--fs-amber)]',
  };
  return tones[tone] || tones.green;
};

const FilterChip = ({ active, tone = 'green', onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-3 py-1.5 text-[11px] font-medium border rounded-full cursor-pointer transition-colors whitespace-nowrap ${filterToneClass(active, tone)}`}
  >
    {children}
  </button>
);

const applyFilters = (list, filters) => {
  let result = list;
  if (filters.urgent) result = result.filter((f) => expiryStatus(f.expiry) === 'urgent');
  if (filters.soon) result = result.filter((f) => ['urgent', 'soon'].includes(expiryStatus(f.expiry)));
  if (filters.produce) result = result.filter((f) => f.cat === 'Produce');
  if (filters.dairy) result = result.filter((f) => f.cat === 'Dairy');
  if (filters.meat) result = result.filter((f) => f.cat === 'Meat');
  return result;
};

const AddItemBar = ({ form, setForm, onSubmit, onCancel, t }) => {
  const inputCls = 'px-2.5 py-2 text-[13px] bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[10px] text-[var(--fs-text)] focus:outline-none focus:border-[var(--fs-green)]';
  const labelCls = 'text-[10px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider';
  return (
    <form onSubmit={onSubmit} className="bg-[var(--fs-surface)] border border-[var(--fs-green-border)] rounded-[14px] p-4 mb-4 flex flex-wrap gap-2.5 items-end">
      <div className="flex flex-col gap-1"><label className={labelCls}>{t('fItemName')}</label><input className={`${inputCls} w-[150px]`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t('fItemNamePh')} /></div>
      <div className="flex flex-col gap-1"><label className={labelCls}>{t('fQty')}</label><input className={`${inputCls} w-[70px] fs-no-spin`} type="number" step="0.1" min="0" value={form.qtyNum} onChange={(e) => setForm({ ...form, qtyNum: e.target.value })} placeholder="1" /></div>
      <div className="flex flex-col gap-1"><label className={labelCls}>{t('fUnit')}</label><input className={`${inputCls} w-[80px]`} value={form.qtyUnit} onChange={(e) => setForm({ ...form, qtyUnit: e.target.value })} placeholder={t('fUnitPh')} /></div>
      <div className="flex flex-col gap-1"><label className={labelCls}>{t('fCat')}</label><select className={inputCls} value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div className="flex flex-col gap-1"><label className={labelCls}>{t('fExpiry')}</label><input className={`${inputCls} w-[150px]`} type="date" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} /></div>
      <button type="submit" className="px-4 py-2 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-bold hover:bg-[#16A34A]">{t('addItemBtn')}</button>
      <button type="button" onClick={onCancel} className="px-3.5 py-2 border border-[var(--fs-border)] rounded-[10px] text-[13px] text-[var(--fs-muted)] hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)]">{t('cancel')}</button>
    </form>
  );
};

const emptyForm = () => ({ name: '', qtyNum: '', qtyUnit: '', cat: 'Produce', expiry: '' });

const FridgePage = ({ externalSearch }) => {
  const { t } = useTranslation();
  const actions = useFridgeActions(t);
  const [showAdd, setShowAdd] = useState(false);
  const [filters, setFilters] = useState({ urgent: false, soon: false, produce: false, dairy: false, meat: false });
  const [form, setForm] = useState(emptyForm());
  const [localSearch, setLocalSearch] = useState('');

  const q = (externalSearch || localSearch || '').toLowerCase();
  const sorted = [...actions.fridge].sort((a, b) => daysLeft(a.expiry) - daysLeft(b.expiry));
  const searched = q ? sorted.filter((f) => f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q)) : sorted;
  const list = applyFilters(searched, filters);

  const toggleF = (k) => setFilters((s) => ({ ...s, [k]: !s[k] }));

  const submitAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.expiry) return;
    actions.addItem({
      id: Date.now(),
      name: form.name.trim(),
      qtyNum: parseFloat(form.qtyNum) || 1,
      qtyUnit: form.qtyUnit.trim() || 'pcs',
      cat: form.cat,
      expiry: form.expiry,
      emoji: guessEmoji(form.name),
      maxDays: Math.max(daysLeft(form.expiry), 1),
    });
    setForm(emptyForm());
    setShowAdd(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-5">
        <h2 className="text-lg font-bold">{t('fridgeTitle')}</h2>
        <TbButton onClick={() => setShowAdd((s) => !s)}>{t('addManually')}</TbButton>
      </div>

      {showAdd && <AddItemBar form={form} setForm={setForm} onSubmit={submitAdd} onCancel={() => setShowAdd(false)} t={t} />}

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

      <div className="flex flex-col gap-2">
        {list.length === 0 ? (
          <div className="text-center py-12 text-[var(--fs-muted)] text-sm">{t('noItemsMatch')}</div>
        ) : (
          list.map((item) => (
            <FridgeItemRow
              key={item.id}
              item={item}
              t={t}
              onChangeQty={actions.changeQty}
              onSetQty={actions.setQty}
              onUse={actions.markUsed}
              onWaste={actions.markWasted}
              onRemove={actions.removeItem}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default FridgePage;
