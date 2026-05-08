import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import ItemRow from './ItemRow';
import { parseDateInput } from '../../utils/freshness';

const Fridge = ({ items, onAdd, onUse, onDiscard, onDelete }) => {
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const isoDate = parseDateInput(date) || date;
    if (!isoDate) return;
    onAdd({
      id: `${Date.now()}`,
      name: name.trim(),
      icon: guessIcon(name),
      quantity: qty.trim() || '1 pc',
      addedDate: new Date().toISOString().slice(0, 10),
      expirationDate: isoDate,
      category: 'other',
      price: 0,
    });
    setName('');
    setQty('');
    setDate('');
  };

  const filtered = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        <div>
          <div className="relative mb-4">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search items..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-50 placeholder:text-emerald-200/30 focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1 scrollbar-thin">
            {filtered.length === 0 && (
              <div className="text-center py-12 text-emerald-200/50 text-sm">No items found</div>
            )}
            {filtered.map((item) => (
              <ItemRow key={item.id} item={item} onUse={onUse} onDiscard={onDiscard} onDelete={onDelete} />
            ))}
          </div>
        </div>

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
      </div>
    </section>
  );
};

function guessIcon(name) {
  const n = name.toLowerCase();
  if (n.includes('milk') || n.includes('yog')) return 'milk';
  if (n.includes('bread') || n.includes('toast')) return 'wheat';
  if (n.includes('apple')) return 'apple';
  if (n.includes('chick') || n.includes('meat')) return 'drumstick';
  if (n.includes('egg')) return 'egg';
  if (n.includes('carrot')) return 'carrot';
  if (n.includes('spin') || n.includes('lett') || n.includes('kale')) return 'leaf';
  if (n.includes('cheese')) return 'cheese';
  if (n.includes('tom')) return 'tomato';
  return 'salad';
}

export default Fridge;
