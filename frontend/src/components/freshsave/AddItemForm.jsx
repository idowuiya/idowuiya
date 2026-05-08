import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { parseDateInput } from '../../utils/freshness';
import { guessIcon } from '../../utils/iconGuesser';

const today = () => new Date().toISOString().slice(0, 10);

const buildItem = ({ name, qty, isoDate }) => ({
  id: `${Date.now()}`,
  name: name.trim(),
  icon: guessIcon(name),
  quantity: qty.trim() || '1 pc',
  addedDate: today(),
  expirationDate: isoDate,
  category: 'other',
  price: 0,
});

const AddItemForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const isoDate = parseDateInput(date) || date;
    if (!isoDate) return;
    onAdd(buildItem({ name, qty, isoDate }));
    setName('');
    setQty('');
    setDate('');
  };

  return (
    <aside className="rounded-2xl border border-emerald-800/40 bg-emerald-950/40 p-5 h-fit">
      <h3 className="text-base font-semibold text-emerald-100 flex items-center gap-2">
        <Plus className="w-4 h-4 text-emerald-400" /> Add item
      </h3>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div>
          <label className="text-xs text-emerald-200/60 uppercase tracking-wide">Item name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Yogurt"
            className="mt-1 w-full px-3 py-2 rounded-lg bg-emerald-900/40 border border-emerald-800/50 text-emerald-50 placeholder:text-emerald-200/30 focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-emerald-200/60 uppercase tracking-wide">Qty</label>
            <input
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder="1 pc"
              className="mt-1 w-full px-3 py-2 rounded-lg bg-emerald-900/40 border border-emerald-800/50 text-emerald-50 placeholder:text-emerald-200/30 focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <div>
            <label className="text-xs text-emerald-200/60 uppercase tracking-wide">Expiration</label>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="dd.mm.yyyy"
              className="mt-1 w-full px-3 py-2 rounded-lg bg-emerald-900/40 border border-emerald-800/50 text-emerald-50 placeholder:text-emerald-200/30 focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add to fridge
        </button>
      </form>
      <p className="mt-3 text-[11px] text-emerald-200/40 leading-relaxed">
        Tip: also accepts ISO format (yyyy-mm-dd)
      </p>
    </aside>
  );
};

export default AddItemForm;
