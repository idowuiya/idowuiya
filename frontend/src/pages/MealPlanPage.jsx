import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { Card, CardTitle, TbButton } from '../components/freshsave/ui';
import { aiSingle } from '../utils/ai';

const MealPlanPage = () => {
  const { t, lang } = useTranslation();
  const { state, setState } = useApp();
  const [generating, setGenerating] = useState(false);
  const [response, setResponse] = useState('');
  const [activeDay, setActiveDay] = useState(null);

  const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  const generate = async () => {
    setGenerating(true);
    setResponse(t('mealPlanLoading'));
    try {
      const items = state.fridge.map((f) => f.name).join(', ');
      const prompt = `Create a 7-day meal plan (Mon–Sun) using: ${items}. Prioritise items expiring soonest. Format: each day on its own line as "Mon: Breakfast | Lunch | Dinner". Keep entries brief (3-5 words each). Minimise waste.`;
      const text = await aiSingle({ prompt, lang });
      setResponse(text);
    } catch (e) {
      setResponse(t('aiError'));
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-5">
        <h2 className="text-lg font-bold">{t('mealPlannerTitle')}</h2>
        <TbButton variant="primary" onClick={generate}>{t('aiGenerate')}</TbButton>
      </div>
      <div className="grid grid-cols-7 gap-1.5 mb-4">
        {days.map((d, i) => (
          <button
            key={d}
            onClick={() => setActiveDay(activeDay === i ? null : i)}
            className={`bg-[var(--fs-surface)] border rounded-[10px] py-2 px-1 text-center cursor-pointer transition-colors min-h-[76px] flex flex-col gap-1 ${
              activeDay === i ? 'border-[var(--fs-green)] bg-[var(--fs-green-bg)]' : 'border-[var(--fs-border)] hover:border-[var(--fs-border2)]'
            }`}
          >
            <div className={`text-[9px] font-semibold uppercase tracking-wider ${activeDay === i ? 'text-[var(--fs-green)]' : 'text-[var(--fs-muted)]'}`}>{t(d)}</div>
            <div className={`text-[15px] font-extrabold ${activeDay === i ? 'text-[var(--fs-green)]' : 'text-[var(--fs-text)]'}`}>{i + 1}</div>
            {state.mealPlan?.[i] && <div className="text-[9px] text-[var(--fs-muted)] leading-tight mt-1">{state.mealPlan[i]}</div>}
          </button>
        ))}
      </div>
      {response && (
        <Card>
          <CardTitle>{t('mealPlanCardTitle')}</CardTitle>
          <div className="text-[13px] leading-relaxed whitespace-pre-wrap">{response}{generating && <span className="fs-blink-cursor" />}</div>
        </Card>
      )}
    </div>
  );
};

export default MealPlanPage;
