import React from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { Card, CardTitle, KpiBox, ExpiryPill, TrafficDot, TbButton } from '../components/freshsave/ui';
import { expiryStatus, expiryLabel, freshnessScore, daysLeft } from '../utils/freshness';

const DashboardPage = ({ onNav }) => {
  const { t } = useTranslation();
  const { state } = useApp();
  const { fridge, user, wastedCount } = state;

  const fresh = fridge.filter((f) => expiryStatus(f.expiry) === 'good').length;
  const soon = fridge.filter((f) => expiryStatus(f.expiry) === 'soon').length;
  const urgent = fridge.filter((f) => expiryStatus(f.expiry) === 'urgent').length;
  const total = fridge.length;
  const usedBefore = total - wastedCount; // simplified
  const useFirst = [...fridge].filter((f) => expiryStatus(f.expiry) !== 'good').sort((a, b) => daysLeft(a.expiry) - daysLeft(b.expiry)).slice(0, 5);
  const score = total ? Math.round(fridge.map(freshnessScore).reduce((a, b) => a + b, 0) / total) : 100;

  return (
    <div className="p-6">
      {/* Welcome banner */}
      <div className="rounded-[14px] p-5 mb-5 flex items-center justify-between gap-3 border border-[var(--fs-green-border)]" style={{ background: 'linear-gradient(135deg, var(--fs-green-bg), var(--fs-surface2))' }}>
        <div>
          <div className="text-[17px] font-bold mb-1">{t('goodMorning')}, {user.name.split(' ')[0]} 👋</div>
          <div className="text-xs text-white/60">
            <span className="text-[var(--fs-amber)] font-bold">{urgent + soon} {t('itemsWasted').toLowerCase().includes('versch') ? 'Artikel' : 'items'}</span> {t('expiringSoonInline')}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[36px] font-extrabold text-[var(--fs-green)] leading-none">{score}</div>
          <div className="text-[10px] text-[var(--fs-muted)] mt-0.5">{t('freshnessScore')}</div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-5">
        <KpiBox label={t('kpiFresh')} value={fresh} sub={{ text: t('kpiUpThisWeek'), tone: 'up' }} tone="green" />
        <KpiBox label={t('kpiSoon')} value={soon} sub={{ text: t('kpiActToday'), tone: 'warn' }} tone="amber" />
        <KpiBox label={t('kpiUrgent')} value={urgent} sub={{ text: t('kpiDontMiss'), tone: 'bad' }} tone="red" />
        <KpiBox label={t('kpiSaved')} value="€4.20" sub={{ text: t('kpiUp12'), tone: 'up' }} tone="blue" />
      </div>

      {/* Use first + This week */}
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-4">
        <Card>
          <CardTitle action={<button onClick={() => onNav('fridge')} className="text-[11px] text-[var(--fs-green)] hover:underline">{t('viewAll')}</button>}>{t('useFirstTitle')}</CardTitle>
          {useFirst.length === 0 ? (
            <div className="text-center py-8 text-[var(--fs-muted)] text-sm">{t('allFresh')}</div>
          ) : (
            <div className="space-y-2">
              {useFirst.map((f) => {
                const s = expiryStatus(f.expiry);
                return (
                  <div key={f.id} className={`flex items-center gap-3 px-3.5 py-2.5 bg-[var(--fs-surface2)] border rounded-[10px] ${s === 'urgent' ? 'border-[var(--fs-red-border)]' : 'border-[var(--fs-amber-border)]'}`}>
                    <TrafficDot status={s} />
                    <span className="text-lg">{f.emoji}</span>
                    <span className="text-[13px] font-medium flex-1">
                      {f.name}<span className="text-[11px] text-[var(--fs-muted)] font-normal ml-2">{f.qtyNum}{f.qtyUnit}</span>
                    </span>
                    <ExpiryPill status={s}>{expiryLabel(f.expiry, t)}</ExpiryPill>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
        <Card>
          <CardTitle>{t('thisWeekCard')}</CardTitle>
          <div className="flex flex-col">
            {[
              [t('totalTracked'), total, 'green'],
              [t('usedBeforeExpiry'), usedBefore, 'green'],
              [t('itemsWasted'), wastedCount, 'red'],
              [t('moneySaved'), '€4.20', 'green'],
            ].map(([label, value, tone]) => (
              <div key={label} className="flex items-center justify-between py-2.5 border-b border-[var(--fs-border)] last:border-b-0">
                <span className="text-xs text-[var(--fs-text)]">{label}</span>
                <span className={`text-sm font-bold ${tone === 'red' ? 'text-[var(--fs-red)]' : 'text-[var(--fs-green)]'}`}>{value}</span>
              </div>
            ))}
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-xs">{t('wasteReduction')}</span>
              <span className="text-sm font-bold text-[var(--fs-green)]">74%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <Card>
        <CardTitle>{t('quickActions')}</CardTitle>
        <div className="flex gap-2 flex-wrap">
          <TbButton onClick={() => onNav('ai')}>{t('qaRecipe')}</TbButton>
          <TbButton onClick={() => onNav('mealplan')}>{t('qaPlan')}</TbButton>
          <TbButton onClick={() => onNav('scanner')}>{t('qaScan')}</TbButton>
          <TbButton onClick={() => onNav('shopping')}>{t('qaShopping')}</TbButton>
        </div>
      </Card>
    </div>
  );
};

export default DashboardPage;
