import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { seedFridge, initialShopping, initialNotifications } from '../mock';

const APP_KEY = 'freshsave_v4_state';

const AppContext = createContext(null);

const defaultState = () => ({
  authed: false,
  onboarded: false,
  user: { name: 'Anna Müller', email: 'anna@restaurant.de', initials: 'AM', plan: 'pro', company: 'Restaurant Seehof' },
  fridge: seedFridge(),
  shopping: initialShopping,
  notifications: initialNotifications,
  scanHistory: [],
  wasteLog: [],
  wastedCount: 0,
  mealPlan: {}, // dayIdx -> string
  toggles: { expiryAlert: true, digest: true, recipeSugg: false, weeklyReport: true, shoppingReminder: false, autoRecipes: true },
});

export const AppProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    const stored = loadFromStorage(APP_KEY, null);
    if (stored && typeof stored === 'object') {
      // Always re-seed fridge with fresh dates so demo is always good
      return { ...defaultState(), ...stored, fridge: stored.fridge?.length ? stored.fridge : seedFridge() };
    }
    return defaultState();
  });

  useEffect(() => { saveToStorage(APP_KEY, state); }, [state]);

  const update = (patch) => setState((s) => ({ ...s, ...patch }));
  const updateUser = (patch) => setState((s) => ({ ...s, user: { ...s.user, ...patch } }));

  const value = { state, setState, update, updateUser };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
