import React from 'react';
import { Refrigerator, Camera, BarChart3, ChefHat, CalendarDays, ShoppingCart, Bell } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

const Navigation = ({ active, onChange, alertCount = 0 }) => {
  const { t } = useTranslation();
  const tabs = [
    { id: 'fridge', label: t('navFridge'), icon: Refrigerator },
    { id: 'scan', label: t('navScan'), icon: Camera },
    { id: 'tracker', label: t('navTracker'), icon: BarChart3 },
    { id: 'recipes', label: t('navRecipes'), icon: ChefHat },
    { id: 'meals', label: t('navMeals'), icon: CalendarDays },
    { id: 'shopping', label: t('navShopping'), icon: ShoppingCart },
    { id: 'alerts', label: t('navAlerts'), icon: Bell },
  ];
  return (
    <nav className="px-6 mt-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200 border ${
                isActive
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                  : 'bg-transparent text-emerald-100/60 border-transparent hover:text-emerald-200 hover:bg-emerald-900/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              {tab.id === 'alerts' && alertCount > 0 && (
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
