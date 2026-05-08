import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { Card, CardTitle, KpiBox } from '../components/freshsave/ui';
import { TRACKER_HISTORY } from '../mock';
import { aiSingle } from '../utils/ai';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const chartOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#7A7F8E', font: { size: 11, family: 'Outfit' } } },
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7A7F8E', font: { size: 11, family: 'Outfit' } } },
  },
};

const TrackerPage = () => {
  const { t, lang } = useTranslation();
  const { state } = useApp();
  const [tab, setTab] = useState('waste');
  const [tip, setTip] = useState(t('loadingTip'));
  const [tipLoading, setTipLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const text = await aiSingle({
          prompt: 'Give one short (2 sentences) food storage tip most people overlook. Be specific. No intro phrase.',
          lang,
        });
        if (!cancelled) { setTip(text); setTipLoading(false); }
      } catch {
        if (!cancelled) { setTip(t('aiError')); setTipLoading(false); }
      }
    })();
    return () => { cancelled = true; };
  }, [lang, t]);

  const wasteData = {
    labels: TRACKER_HISTORY.weeks,
    datasets: [
      { label: t('legendWasted'), data: TRACKER_HISTORY.wasted, backgroundColor: 'rgba(239,68,68,.6)', borderRadius: 4 },
      { label: t('legendUsed'), data: TRACKER_HISTORY.used, backgroundColor: 'rgba(34,197,94,.6)', borderRadius: 4 },
    ],
  };
  const moneyData = {
    labels: TRACKER_HISTORY.weeks,
    datasets: [{ label: t('legendSaved'), data: TRACKER_HISTORY.saved, backgroundColor: 'rgba(34,197,94,.6)', borderRadius: 4 }],
  };
  const moneyOpts = { ...chartOpts, scales: { ...chartOpts.scales, y: { ...chartOpts.scales.y, ticks: { ...chartOpts.scales.y.ticks, callback: (v) => `€${v}` } } } };

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-5">{t('trackerTitle')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-5">
        <KpiBox label={t('trackerKpiReduction')} value="74%" sub={{ text: t('kpiUpMonth'), tone: 'up' }} tone="green" />
        <KpiBox label={t('trackerKpiSaved')} value="€28" sub={{ text: t('kpiUp6Week'), tone: 'up' }} tone="blue" />
        <KpiBox label={t('trackerKpiWasted')} value={state.wastedCount} sub={{ text: t('kpiLog'), tone: 'warn' }} tone="amber" />
      </div>
      <Card>
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div className="text-[13px] font-bold">{t('weeklyPerformance')}</div>
          <div className="flex gap-1.5">
            <button onClick={() => setTab('waste')} className={`px-3 py-1.5 text-[11px] font-semibold rounded-full transition-colors ${tab === 'waste' ? 'bg-[var(--fs-green-bg)] border border-[var(--fs-green-border)] text-[var(--fs-green)]' : 'bg-[var(--fs-surface2)] border border-[var(--fs-border)] text-[var(--fs-muted)]'}`}>{t('tabWasteUsed')}</button>
            <button onClick={() => setTab('money')} className={`px-3 py-1.5 text-[11px] font-semibold rounded-full transition-colors ${tab === 'money' ? 'bg-[var(--fs-green-bg)] border border-[var(--fs-green-border)] text-[var(--fs-green)]' : 'bg-[var(--fs-surface2)] border border-[var(--fs-border)] text-[var(--fs-muted)]'}`}>{t('tabMoney')}</button>
          </div>
        </div>
        {tab === 'waste' ? (
          <>
            <div className="flex flex-wrap gap-3 mb-2">
              <span className="flex items-center gap-1.5 text-[11px] text-[var(--fs-muted)]"><span className="w-2.5 h-2.5 rounded-sm bg-[#F09595]" />{t('legendWasted')}</span>
              <span className="flex items-center gap-1.5 text-[11px] text-[var(--fs-muted)]"><span className="w-2.5 h-2.5 rounded-sm bg-[var(--fs-green)]" />{t('legendUsed')}</span>
            </div>
            <div className="h-[200px] relative"><Bar data={wasteData} options={chartOpts} /></div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap gap-3 mb-2">
              <span className="flex items-center gap-1.5 text-[11px] text-[var(--fs-muted)]"><span className="w-2.5 h-2.5 rounded-sm bg-[var(--fs-green)]" />{t('legendSaved')}</span>
            </div>
            <div className="h-[200px] relative"><Bar data={moneyData} options={moneyOpts} /></div>
          </>
        )}
      </Card>
      <div className="grid lg:grid-cols-[2fr_1fr] gap-4">
        <Card>
          <CardTitle>{t('wasteLogTitle')}</CardTitle>
          {state.wasteLog.length === 0 ? (
            <div className="text-center py-6 text-[var(--fs-muted)] text-sm">{t('noWasteYet')}</div>
          ) : (
            state.wasteLog.map((w, i) => (
              <div key={`${w.name}-${i}-${w.time}`} className="flex items-center gap-2.5 py-2 border-b border-[var(--fs-border)] last:border-b-0 text-xs">
                <span className="text-base">{w.emoji}</span>
                <span>{w.name}</span>
                <span className="ml-auto text-[10px] text-[var(--fs-muted2)]">{w.time}</span>
              </div>
            ))
          )}
        </Card>
        <div className="bg-[var(--fs-purple-bg)] border border-purple-500/20 rounded-[14px] p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--fs-purple)] fs-ai-dot" />
            <span className="text-[11px] font-semibold text-[var(--fs-purple)]">{t('aiTipLabel')}</span>
          </div>
          <div className="text-[13px] leading-relaxed">{tip}{tipLoading && <span className="fs-blink-cursor" />}</div>
        </div>
      </div>
    </div>
  );
};

export default TrackerPage;
