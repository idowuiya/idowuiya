import React, { useEffect, useMemo, useState } from 'react';
import Header from '../components/freshsave/Header';
import StatsRow from '../components/freshsave/StatsRow';
import UseFirstAlert from '../components/freshsave/UseFirstAlert';
import Navigation from '../components/freshsave/Navigation';
import Fridge from '../components/freshsave/Fridge';
import { ScanTab, TrackerTab, RecipesTab, MealPlanTab, ShoppingTab, AlertsTab } from '../components/freshsave/OtherTabs';
import { initialItems, mockAlerts } from '../mock';
import { getDaysUntilExpiry } from '../utils/freshness';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const STORAGE_KEY = 'freshsave_items_v2';
const SAVED_KEY = 'freshsave_saved_v2';
const DEFAULT_SAVED = 12.45;

// --- helpers (extracted to reduce component complexity) ---

const computeStats = (items) => {
  const stats = { fresh: 0, expiring: 0, useToday: 0, wasted: 0 };
  items.forEach((i) => {
    const d = getDaysUntilExpiry(i.expirationDate);
    if (d < 0) stats.wasted += 1;
    else if (d === 0) stats.useToday += 1;
    else if (d <= 3) stats.expiring += 1;
    else stats.fresh += 1;
  });
  return stats;
};

const computeUseFirst = (items) =>
  [...items]
    .filter((i) => getDaysUntilExpiry(i.expirationDate) >= 0)
    .sort((a, b) => getDaysUntilExpiry(a.expirationDate) - getDaysUntilExpiry(b.expirationDate))
    .slice(0, 3);

const ALERT_BADGE_TYPES = new Set(['urgent', 'warning']);
const getAlertBadgeCount = () => mockAlerts.filter((a) => ALERT_BADGE_TYPES.has(a.type)).length;

const TAB_VIEWS = {
  scan: <ScanTab />,
  tracker: <TrackerTab />,
  recipes: <RecipesTab />,
  meals: <MealPlanTab />,
  shopping: <ShoppingTab />,
  alerts: <AlertsTab />,
};

// --- component ---

const FreshSave = () => {
  const [items, setItems] = useState(() => loadFromStorage(STORAGE_KEY, initialItems));
  const [weekSaved, setWeekSaved] = useState(() => {
    const v = loadFromStorage(SAVED_KEY, DEFAULT_SAVED);
    const num = typeof v === 'number' ? v : parseFloat(v);
    return Number.isFinite(num) ? num : DEFAULT_SAVED;
  });
  const [active, setActive] = useState('fridge');
  const [showAlert, setShowAlert] = useState(true);

  useEffect(() => { saveToStorage(STORAGE_KEY, items); }, [items]);
  useEffect(() => { saveToStorage(SAVED_KEY, weekSaved); }, [weekSaved]);

  const stats = useMemo(() => computeStats(items), [items]);
  const useFirstItems = useMemo(() => computeUseFirst(items), [items]);

  const handleAdd = (item) => setItems((prev) => [item, ...prev]);
  const handleUse = (id) => {
    const it = items.find((x) => x.id === id);
    if (it && it.price) setWeekSaved((s) => +(s + it.price).toFixed(2));
    setItems((prev) => prev.filter((x) => x.id !== id));
  };
  const handleDiscard = (id) => setItems((prev) => prev.filter((x) => x.id !== id));
  const handleDelete = (id) => setItems((prev) => prev.filter((x) => x.id !== id));

  return (
    <div
      className="min-h-screen bg-[#0b1410] text-emerald-50"
      style={{
        backgroundImage:
          'radial-gradient(1200px 600px at 10% -10%, rgba(16,185,129,0.08), transparent), radial-gradient(800px 400px at 90% 0%, rgba(5,150,105,0.06), transparent)',
      }}
    >
      <Header weekSaved={weekSaved} />
      <StatsRow stats={stats} />
      {showAlert && <UseFirstAlert items={useFirstItems} onDismiss={() => setShowAlert(false)} />}
      <Navigation active={active} onChange={setActive} alertCount={getAlertBadgeCount()} />

      {active === 'fridge' ? (
        <Fridge
          items={items}
          onAdd={handleAdd}
          onUse={handleUse}
          onDiscard={handleDiscard}
          onDelete={handleDelete}
        />
      ) : (
        TAB_VIEWS[active]
      )}
    </div>
  );
};

export default FreshSave;
