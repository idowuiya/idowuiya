import React from 'react';
import { Camera, Sparkles, Image as ImageIcon, ScanLine } from 'lucide-react';
import { ChefHat, CalendarDays, ShoppingCart, Bell, BarChart3, Plus, Check, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';
import { mockRecipes, mockShoppingList, mockMealPlan, mockAlerts, mockTrackerData } from '../../mock';

export const ScanTab = () => (
  <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
    <div className="rounded-2xl border-2 border-dashed border-emerald-700/40 bg-emerald-950/30 p-10 text-center">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
        <Camera className="w-7 h-7 text-emerald-300" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-emerald-50">Scan a barcode or receipt</h3>
      <p className="text-sm text-emerald-200/60 mt-1 max-w-md mx-auto">
        Point your camera at a barcode, or upload a receipt to auto-add items to your fridge.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
        <button className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-sm font-semibold flex items-center gap-2 transition-colors">
          <ScanLine className="w-4 h-4" /> Open scanner
        </button>
        <button className="px-4 py-2.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-900/60 border border-emerald-700/40 text-emerald-200 text-sm font-medium flex items-center gap-2 transition-colors">
          <ImageIcon className="w-4 h-4" /> Upload receipt
        </button>
      </div>
    </div>
  </div>
);

export const TrackerTab = () => {
  const t = mockTrackerData;
  const max = Math.max(...t.history.map((h) => h.saved + h.wasted));
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { label: 'Saved this week', value: `€${t.weekSaved.toFixed(2)}`, icon: TrendingUp, tone: 'text-emerald-300' },
          { label: 'Saved this month', value: `€${t.monthSaved.toFixed(2)}`, icon: BarChart3, tone: 'text-emerald-300' },
          { label: 'Waste rate', value: `${t.wasteRate}%`, icon: TrendingDown, tone: 'text-amber-300' },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="rounded-xl border border-emerald-800/40 bg-emerald-950/40 p-4">
              <div className="flex items-center justify-between">
                <div className="text-xs uppercase tracking-wide text-emerald-200/60">{c.label}</div>
                <Icon className={`w-4 h-4 ${c.tone}`} />
              </div>
              <div className={`text-2xl font-semibold mt-2 ${c.tone}`}>{c.value}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-emerald-800/40 bg-emerald-950/40 p-5">
        <h3 className="text-base font-semibold text-emerald-100">Weekly trend</h3>
        <div className="mt-5 grid grid-cols-4 gap-4">
          {t.history.map((h) => (
            <div key={h.week} className="flex flex-col items-center">
              <div className="flex items-end gap-1 h-32">
                <div className="w-5 rounded-t bg-emerald-500/80" style={{ height: `${(h.saved / max) * 100}%` }} />
                <div className="w-5 rounded-t bg-rose-500/70" style={{ height: `${(h.wasted / max) * 100}%` }} />
              </div>
              <div className="mt-2 text-xs text-emerald-200/60">{h.week}</div>
              <div className="text-[11px] text-emerald-300/80">€{h.saved.toFixed(2)}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-4 text-xs text-emerald-200/60">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Saved</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-rose-500" /> Wasted</span>
        </div>
      </div>
    </div>
  );
};

export const RecipesTab = () => (
  <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
    <div className="flex items-center gap-2 mb-4">
      <Sparkles className="w-4 h-4 text-emerald-300" />
      <h3 className="text-base font-semibold text-emerald-100">AI-suggested recipes from your fridge</h3>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {mockRecipes.map((r) => (
        <div key={r.id} className="group rounded-xl overflow-hidden border border-emerald-800/40 bg-emerald-950/40 hover:border-emerald-600/50 transition-colors">
          <div className="aspect-[16/10] overflow-hidden bg-emerald-900/40">
            <img src={r.image} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-emerald-400" />
              <h4 className="text-sm font-semibold text-emerald-50">{r.title}</h4>
            </div>
            <div className="flex items-center gap-2 mt-2 text-xs text-emerald-200/60">
              <span>{r.time}</span><span>•</span><span>{r.difficulty}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {r.uses.map((u) => (
                <span key={u} className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">{u}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const MealPlanTab = () => (
  <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
    <div className="flex items-center gap-2 mb-4">
      <CalendarDays className="w-4 h-4 text-emerald-300" />
      <h3 className="text-base font-semibold text-emerald-100">This week's meal plan</h3>
    </div>
    <div className="rounded-2xl border border-emerald-800/40 bg-emerald-950/40 overflow-hidden">
      <div className="grid grid-cols-[80px_1fr_1fr_1fr] text-xs uppercase tracking-wide text-emerald-200/60 border-b border-emerald-800/40">
        <div className="px-4 py-3">Day</div>
        <div className="px-4 py-3">Breakfast</div>
        <div className="px-4 py-3">Lunch</div>
        <div className="px-4 py-3">Dinner</div>
      </div>
      {mockMealPlan.map((m, idx) => (
        <div key={m.day} className={`grid grid-cols-[80px_1fr_1fr_1fr] text-sm ${idx % 2 ? 'bg-emerald-950/20' : ''}`}>
          <div className="px-4 py-3 font-semibold text-emerald-300">{m.day}</div>
          <div className="px-4 py-3 text-emerald-100/80">{m.breakfast}</div>
          <div className="px-4 py-3 text-emerald-100/80">{m.lunch}</div>
          <div className="px-4 py-3 text-emerald-100/80">{m.dinner}</div>
        </div>
      ))}
    </div>
  </div>
);

export const ShoppingTab = () => {
  const [list, setList] = React.useState(mockShoppingList);
  const [input, setInput] = React.useState('');
  const toggle = (id) => setList((l) => l.map((x) => (x.id === id ? { ...x, checked: !x.checked } : x)));
  const add = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setList((l) => [...l, { id: `s${Date.now()}`, name: input.trim(), quantity: '1', checked: false }]);
    setInput('');
  };
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="flex items-center gap-2 mb-4">
        <ShoppingCart className="w-4 h-4 text-emerald-300" />
        <h3 className="text-base font-semibold text-emerald-100">Shopping list</h3>
      </div>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add to shopping list..."
          className="flex-1 px-3 py-2 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-emerald-50 placeholder:text-emerald-200/30 focus:outline-none focus:border-emerald-500/60"
        />
        <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-sm font-semibold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>
      <div className="space-y-2">
        {list.map((item) => (
          <button
            key={item.id}
            onClick={() => toggle(item.id)}
            className="w-full flex items-center gap-3 p-3 rounded-xl border border-emerald-800/40 bg-emerald-950/30 hover:bg-emerald-950/50 transition-colors text-left"
          >
            <span className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${item.checked ? 'bg-emerald-500 border-emerald-500' : 'border-emerald-700/60'}`}>
              {item.checked && <Check className="w-3 h-3 text-emerald-950" />}
            </span>
            <div className="flex-1 min-w-0">
              <div className={`text-sm font-medium ${item.checked ? 'text-emerald-200/40 line-through' : 'text-emerald-50'}`}>{item.name}</div>
              <div className="text-xs text-emerald-200/50">{item.quantity}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const AlertsTab = () => {
  const tone = {
    urgent: { bg: 'bg-rose-950/30', border: 'border-rose-700/40', icon: 'text-rose-400' },
    warning: { bg: 'bg-amber-950/30', border: 'border-amber-700/40', icon: 'text-amber-300' },
    info: { bg: 'bg-emerald-950/30', border: 'border-emerald-700/40', icon: 'text-emerald-300' },
    success: { bg: 'bg-emerald-950/40', border: 'border-emerald-600/40', icon: 'text-emerald-300' },
  };
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="flex items-center gap-2 mb-4">
        <Bell className="w-4 h-4 text-emerald-300" />
        <h3 className="text-base font-semibold text-emerald-100">Alerts</h3>
      </div>
      <div className="space-y-2">
        {mockAlerts.map((a) => {
          const t = tone[a.type];
          const Icon = a.type === 'success' ? Check : AlertTriangle;
          return (
            <div key={a.id} className={`flex items-start gap-3 p-4 rounded-xl border ${t.border} ${t.bg}`}>
              <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${t.icon}`} />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-emerald-50">{a.title}</div>
                  <div className="text-xs text-emerald-200/40 whitespace-nowrap">{a.time}</div>
                </div>
                <div className="text-sm text-emerald-100/70 mt-1">{a.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
