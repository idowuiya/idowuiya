import React, { useEffect, useMemo, useState } from 'react';
import Header from '../components/freshsave/Header';
import StatsRow from '../components/freshsave/StatsRow';
import UseFirstAlert from '../components/freshsave/UseFirstAlert';
import Navigation from '../components/freshsave/Navigation';
import Fridge from '../components/freshsave/Fridge';
import { ScanTab, TrackerTab, RecipesTab, MealPlanTab, ShoppingTab, AlertsTab } from '../components/freshsave/OtherTabs';
import { initialItems, mockAlerts } from '../mock';
import { getDaysUntilExpiry } from '../utils/freshness';

const STORAGE_KEY = 'freshsave_items_v2';
const SAVED_KEY = 'freshsave_saved_v2';

const FreshSave = () => {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) { /* ignore */ }
    return initialItems;
  });
  const [weekSaved, setWeekSaved] = useState(() => {
    try {
      const v = localStorage.getItem(SAVED_KEY);
      return v ? parseFloat(v) : 12.45;
    } catch (e) { return 12.45; }
  });
  const [active, setActive] = useState('fridge');
  const [showAlert, setShowAlert] = useState(true);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) { /* ignore */ }
  }, [items]);

  useEffect(() => {
    try { localStorage.setItem(SAVED_KEY, String(weekSaved)); } catch (e) { /* ignore */ }
  }, [weekSaved]);

  const stats = useMemo(() => {
    let fresh = 0, expiring = 0, useToday = 0, wasted = 0;
    items.forEach((i) => {
      const d = getDaysUntilExpiry(i.expirationDate);
      if (d < 0) wasted++;
      else if (d === 0) useToday++;
      else if (d <= 3) expiring++;
      else fresh++;
    });
    return { fresh, expiring, useToday, wasted };
  }, [items]);

  const useFirstItems = useMemo(() => {
    return [...items]
      .filter((i) => getDaysUntilExpiry(i.expirationDate) >= 0)
      .sort((a, b) => getDaysUntilExpiry(a.expirationDate) - getDaysUntilExpiry(b.expirationDate))
      .slice(0, 3);
  }, [items]);

  const handleAdd = (item) => setItems((prev) => [item, ...prev]);
  const handleUse = (id) => {
    const it = items.find((x) => x.id === id);
    if (it && it.price) setWeekSaved((s) => +(s + it.price).toFixed(2));
    setItems((prev) => prev.filter((x) => x.id !== id));
  };
  const handleDiscard = (id) => setItems((prev) => prev.filter((x) => x.id !== id));
  const handleDelete = (id) => setItems((prev) => prev.filter((x) => x.id !== id));

  return (
    <div className="min-h-screen bg-[#0b1410] text-emerald-50" style={{ backgroundImage: 'radial-gradient(1200px 600px at 10% -10%, rgba(16,185,129,0.08), transparent), radial-gradient(800px 400px at 90% 0%, rgba(5,150,105,0.06), transparent)' }}>
      <Header weekSaved={weekSaved} />
      <StatsRow stats={stats} />
      {showAlert && <UseFirstAlert items={useFirstItems} onDismiss={() => setShowAlert(false)} />}
      <Navigation active={active} onChange={setActive} alertCount={mockAlerts.filter(a => a.type === 'urgent' || a.type === 'warning').length} />

      {active === 'fridge' && (
        <Fridge
          items={items}
          onAdd={handleAdd}
          onUse={handleUse}
          onDiscard={handleDiscard}
          onDelete={handleDelete}
        />
      )}
      {active === 'scan' && <ScanTab />}
      {active === 'tracker' && <TrackerTab />}
      {active === 'recipes' && <RecipesTab />}
      {active === 'meals' && <MealPlanTab />}
      {active === 'shopping' && <ShoppingTab />}
      {active === 'alerts' && <AlertsTab />}
    </div>
  );
};

export default FreshSave;
