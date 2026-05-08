import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { TbButton } from '../components/freshsave/ui';
import { aiSingle } from '../utils/ai';

const ShoppingPage = () => {
  const { t, lang } = useTranslation();
  const { state, setState } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const toggle = (id) => {
    setState((s) => ({ ...s, shopping: s.shopping.map((x) => (x.id === id ? { ...x, checked: !x.checked } : x)) }));
  };

  const generate = async () => {
    setLoading(true);
    setError('');
    try {
      const items = state.fridge.map((f) => f.name).join(', ');
      const prompt = `My fridge: ${items}. Suggest 6 grocery items the user is likely missing. Return ONLY a JSON array with no markdown, no prose: [{"name":"...","cat":"Produce|Dairy|Meat|Bakery|Pantry|Frozen|Beverage","emoji":"single emoji"}]`;
      const text = await aiSingle({ prompt, lang });
      const cleaned = text.replace(/```json|```/g, '').trim();
      const start = cleaned.indexOf('[');
      const end = cleaned.lastIndexOf(']');
      const json = start >= 0 && end >= 0 ? cleaned.slice(start, end + 1) : cleaned;
      const arr = JSON.parse(json);
      const newList = arr.map((s, i) => ({ id: Date.now() + i, name: s.name, cat: s.cat || 'Pantry', emoji: s.emoji || '🛒', checked: false }));
      setState((s) => ({ ...s, shopping: newList }));
    } catch (e) {
      setError(t('aiError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-2">
        <h2 className="text-lg font-bold">{t('shoppingTitle')}</h2>
        <TbButton variant="primary" onClick={generate}>{t('aiSuggest')}</TbButton>
      </div>
      <div className="text-xs text-[var(--fs-muted)] mb-4">{t('shoppingSubtitle')}</div>
      {loading && <div className="text-[var(--fs-muted)] text-sm py-4">{t('shoppingLoading')}<span className="fs-blink-cursor" /></div>}
      {error && <div className="text-[var(--fs-red)] text-sm py-2">{error}</div>}
      {!loading && state.shopping.length === 0 && <div className="text-center py-12 text-[var(--fs-muted)] text-sm">{t('noShoppingItems')}</div>}
      <div className="space-y-2">
        {state.shopping.map((item) => (
          <button
            key={item.id}
            onClick={() => toggle(item.id)}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[10px] hover:border-[var(--fs-border2)] transition-colors text-left ${item.checked ? 'opacity-50' : ''}`}
          >
            <div className={`w-[18px] h-[18px] border-[1.5px] rounded-[5px] flex items-center justify-center text-xs flex-shrink-0 ${item.checked ? 'bg-[var(--fs-green)] border-[var(--fs-green)] text-[#0A1A0A]' : 'border-[var(--fs-border2)]'}`}>
              {item.checked && '✓'}
            </div>
            <span className="text-base">{item.emoji}</span>
            <div className="flex-1">
              <div className={`text-sm font-medium ${item.checked ? 'line-through' : ''}`}>{item.name}</div>
              <div className="text-[11px] text-[var(--fs-muted)]">{item.cat}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShoppingPage;
