import { useCallback } from 'react';
import { useApp } from '../state/AppContext';

// Encapsulates fridge item mutations + side-effects (notifications, waste log)
export const useFridgeActions = (t) => {
  const { state, setState } = useApp();

  const updateFridge = useCallback(
    (updater) => setState((s) => ({ ...s, fridge: updater(s.fridge) })),
    [setState]
  );

  const changeQty = useCallback((id, delta) => {
    setState((s) => {
      const f = s.fridge.find((x) => x.id === id);
      if (!f) return s;
      const newQ = Math.max(0, parseFloat((f.qtyNum + delta).toFixed(2)));
      if (newQ === 0) {
        if (window.confirm(t('qty0Confirm'))) return { ...s, fridge: s.fridge.filter((x) => x.id !== id) };
        return s;
      }
      return { ...s, fridge: s.fridge.map((x) => (x.id === id ? { ...x, qtyNum: newQ } : x)) };
    });
  }, [setState, t]);

  const setQty = useCallback((id, val) => {
    const n = parseFloat(val);
    if (!isNaN(n) && n >= 0) updateFridge((arr) => arr.map((x) => (x.id === id ? { ...x, qtyNum: n } : x)));
  }, [updateFridge]);

  const removeItem = useCallback((id) => {
    updateFridge((arr) => arr.filter((x) => x.id !== id));
  }, [updateFridge]);

  const markUsed = useCallback((id) => {
    setState((s) => {
      const f = s.fridge.find((x) => x.id === id);
      if (!f) return s;
      return {
        ...s,
        fridge: s.fridge.filter((x) => x.id !== id),
        notifications: [
          { id: `n${Date.now()}`, type: 'success', icon: '✅', title: `${f.emoji} ${f.name} ${t('itemUsedTitle')}`, body: t('itemUsedBody'), time: t('justNow'), unread: true },
          ...s.notifications,
        ],
      };
    });
  }, [setState, t]);

  const markWasted = useCallback((id) => {
    setState((s) => {
      const f = s.fridge.find((x) => x.id === id);
      if (!f) return s;
      return {
        ...s,
        fridge: s.fridge.filter((x) => x.id !== id),
        wasteLog: [{ emoji: f.emoji, name: f.name, time: t('justNow') }, ...s.wasteLog],
        wastedCount: s.wastedCount + 1,
        notifications: [
          { id: `n${Date.now()}`, type: 'danger', icon: '🗑', title: `${f.emoji} ${f.name} ${t('itemWastedTitle')}`, body: t('itemWastedBody'), time: t('justNow'), unread: true },
          ...s.notifications,
        ],
      };
    });
  }, [setState, t]);

  const addItem = useCallback((item) => {
    updateFridge((arr) => [...arr, item]);
  }, [updateFridge]);

  return { fridge: state.fridge, changeQty, setQty, removeItem, markUsed, markWasted, addItem };
};
