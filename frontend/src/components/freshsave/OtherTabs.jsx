import React from 'react';
import { Camera, Sparkles, Image as ImageIcon, ScanLine, ChefHat, CalendarDays, ShoppingCart, Bell, BarChart3, Plus, Check, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';
import { mockRecipes, mockShoppingList, mockMealPlan, mockTrackerData } from '../../mock';
import { useTranslation } from '../../i18n/LanguageContext';

const formatEUR = (n, lang) => {
  try {
    return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(n);
  } catch (e) {
    return `€${n.toFixed(2)}`;
  }
};

export const ScanTab = () => {
  const { t } = useTranslation();
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="rounded-2xl border-2 border-dashed border-emerald-700/40 bg-emerald-950/30 p-10 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
          <Camera className="w-7 h-7 text-emerald-300" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-emerald-50">{t('scanTitle')}</h3>
        <p className="text-sm text-emerald-200/60 mt-1 max-w-md mx-auto">{t('scanDesc')}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-sm font-semibold flex items-center gap-2 transition-colors">
            <ScanLine className="w-4 h-4" /> {t('openScanner')}
          </button>
          <button className="px-4 py-2.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-900/60 border border-emerald-700/40 text-emerald-200 text-sm font-medium flex items-center gap-2 transition-colors">
            <ImageIcon className="w-4 h-4" /> {t('uploadReceipt')}
          </button>
        </div>
      </div>
    </div>
  );
};

export const TrackerTab = () => {
  const { t, lang } = useTranslation();
  const data = mockTrackerData;
  const max = Math.max(...data.history.map((h) => h.saved + h.wasted));
  const cards = [
    { label: t('savedThisWeek'), value: formatEUR(data.weekSaved, lang), icon: TrendingUp, tone: 'text-emerald-300' },
    { label: t('savedThisMonth'), value: formatEUR(data.monthSaved, lang), icon: BarChart3, tone: 'text-emerald-300' },
    { label: t('wasteRate'), value: `${data.wasteRate}%`, icon: TrendingDown, tone: 'text-amber-300' },
  ];
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="grid sm:grid-cols-3 gap-3">
        {cards.map((c) => {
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
        <h3 className="text-base font-semibold text-emerald-100">{t('weeklyTrend')}</h3>
        <div className="mt-5 grid grid-cols-4 gap-4">
          {data.history.map((h) => (
            <div key={h.week} className="flex flex-col items-center">
              <div className="flex items-end gap-1 h-32">
                <div className="w-5 rounded-t bg-emerald-500/80" style={{ height: `${(h.saved / max) * 100}%` }} />
                <div className="w-5 rounded-t bg-rose-500/70" style={{ height: `${(h.wasted / max) * 100}%` }} />
              </div>
              <div className="mt-2 text-xs text-emerald-200/60">{h.week}</div>
              <div className="text-[11px] text-emerald-300/80">{formatEUR(h.saved, lang)}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-4 text-xs text-emerald-200/60">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> {t('legendSaved')}</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-rose-500" /> {t('legendWasted')}</span>
        </div>
      </div>
    </div>
  );
};

export const RecipesTab = () => {
  const { t } = useTranslation();
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-emerald-300" />
        <h3 className="text-base font-semibold text-emerald-100">{t('recipesTitle')}</h3>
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
};

export const MealPlanTab = () => {
  const { t, dict } = useTranslation();
  const dayMap = dict.days || {};
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="flex items-center gap-2 mb-4">
        <CalendarDays className="w-4 h-4 text-emerald-300" />
        <h3 className="text-base font-semibold text-emerald-100">{t('mealPlanTitle')}</h3>
      </div>
      <div className="rounded-2xl border border-emerald-800/40 bg-emerald-950/40 overflow-hidden">
        <div className="grid grid-cols-[80px_1fr_1fr_1fr] text-xs uppercase tracking-wide text-emerald-200/60 border-b border-emerald-800/40">
          <div className="px-4 py-3">{t('colDay')}</div>
          <div className="px-4 py-3">{t('colBreakfast')}</div>
          <div className="px-4 py-3">{t('colLunch')}</div>
          <div className="px-4 py-3">{t('colDinner')}</div>
        </div>
        {mockMealPlan.map((m, idx) => (
          <div key={m.day} className={`grid grid-cols-[80px_1fr_1fr_1fr] text-sm ${idx % 2 ? 'bg-emerald-950/20' : ''}`}>
            <div className="px-4 py-3 font-semibold text-emerald-300">{dayMap[m.day] || m.day}</div>
            <div className="px-4 py-3 text-emerald-100/80">{m.breakfast}</div>
            <div className="px-4 py-3 text-emerald-100/80">{m.lunch}</div>
            <div className="px-4 py-3 text-emerald-100/80">{m.dinner}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ShoppingTab = () => {
  const { t } = useTranslation();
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
        <h3 className="text-base font-semibold text-emerald-100">{t('shoppingTitle')}</h3>
      </div>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('addToShopping')}
          className="flex-1 px-3 py-2 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-emerald-50 placeholder:text-emerald-200/30 focus:outline-none focus:border-emerald-500/60"
        />
        <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-sm font-semibold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> {t('add')}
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
  const { t } = useTranslation();
  const tone = {
    urgent: { bg: 'bg-rose-950/30', border: 'border-rose-700/40', icon: 'text-rose-400' },
    warning: { bg: 'bg-amber-950/30', border: 'border-amber-700/40', icon: 'text-amber-300' },
    info: { bg: 'bg-emerald-950/30', border: 'border-emerald-700/40', icon: 'text-emerald-300' },
    success: { bg: 'bg-emerald-950/40', border: 'border-emerald-600/40', icon: 'text-emerald-300' },
  };
  const alerts = [
    { id: 'a1', type: 'urgent', ...t('alertSpinachToday'), time: t('timeAgo2h') },
    { id: 'a2', type: 'warning', ...t('alertMilkSoon'), time: t('timeAgo5h') },
    { id: 'a3', type: 'info', ...t('alertBreadSoon'), time: t('timeAgo1d') },
    { id: 'a4', type: 'success', ...t('alertSavedWeek'), time: t('timeAgo2d') },
  ];
  return (
    <div className="px-6 mt-6 max-w-6xl mx-auto pb-12">
      <div className="flex items-center gap-2 mb-4">
        <Bell className="w-4 h-4 text-emerald-300" />
        <h3 className="text-base font-semibold text-emerald-100">{t('alertsTitle')}</h3>
      </div>
      <div className="space-y-2">
        {alerts.map((a) => {
          const tn = tone[a.type];
          const Icon = a.type === 'success' ? Check : AlertTriangle;
          return (
            <div key={a.id} className={`flex items-start gap-3 p-4 rounded-xl border ${tn.border} ${tn.bg}`}>
              <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${tn.icon}`} />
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
