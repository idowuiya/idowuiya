import React, { useState } from 'react';
import { useApp } from '../state/AppContext';
import Sidebar from '../components/freshsave/Sidebar';
import TopBar from '../components/freshsave/TopBar';

import DashboardPage from '../pages/DashboardPage';
import FridgePage from '../pages/FridgePage';
import ScannerPage from '../pages/ScannerPage';
import MealPlanPage from '../pages/MealPlanPage';
import ShoppingPage from '../pages/ShoppingPage';
import TrackerPage from '../pages/TrackerPage';
import AIPage from '../pages/AIPage';
import AlertsPage from '../pages/AlertsPage';
import SettingsPage from '../pages/SettingsPage';

const MainApp = () => {
  const { update } = useApp();
  const [page, setPage] = useState('dashboard');
  const [search, setSearch] = useState('');

  const onNav = (name) => {
    setPage(name);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 });
  };

  const onSignOut = () => update({ authed: false });

  return (
    <div className="flex bg-[var(--fs-bg)] min-h-screen">
      <Sidebar active={page} onNav={onNav} onSignOut={onSignOut} />
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <TopBar active={page} onNav={onNav} search={search} setSearch={setSearch} />
        <main className="flex-1 overflow-y-auto fs-scroll">
          {page === 'dashboard' && <DashboardPage onNav={onNav} />}
          {page === 'fridge' && <FridgePage externalSearch={search} />}
          {page === 'scanner' && <ScannerPage />}
          {page === 'mealplan' && <MealPlanPage />}
          {page === 'shopping' && <ShoppingPage />}
          {page === 'tracker' && <TrackerPage />}
          {page === 'ai' && <AIPage />}
          {page === 'alerts' && <AlertsPage />}
          {page === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
};

export default MainApp;
