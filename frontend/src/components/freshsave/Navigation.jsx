import React from 'react';
import { Refrigerator, Camera, BarChart3, ChefHat, CalendarDays, ShoppingCart, Bell } from 'lucide-react';

const tabs = [
  { id: 'fridge', label: 'Fridge', icon: Refrigerator },
  { id: 'scan', label: 'Scan', icon: Camera },
  { id: 'tracker', label: 'Tracker', icon: BarChart3 },
  { id: 'recipes', label: 'AI Recipes', icon: ChefHat },
  { id: 'meals', label: 'Meal Plan', icon: CalendarDays },
  { id: 'shopping', label: 'Shopping', icon: ShoppingCart },
  { id: 'alerts', label: 'Alerts', icon: Bell },
];

const Navigation = ({ active, onChange, alertCount = 0 }) => {
  return (
    <nav className="px-6 mt-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin pb-1">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200 border ${
                isActive
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                  : 'bg-transparent text-emerald-100/60 border-transparent hover:text-emerald-200 hover:bg-emerald-900/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
              {t.id === 'alerts' && alertCount > 0 && (
                <span className="ml-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {alertCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="h-px w-full bg-emerald-900/40 mt-1" />
    </nav>
  );
};

export default Navigation;
