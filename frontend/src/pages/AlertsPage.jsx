import React from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { TbButton } from '../components/freshsave/ui';

const toneClass = (type, unread) => {
  if (!unread) return 'border-[var(--fs-border)]';
  if (type === 'danger') return 'border-[var(--fs-red-border)]';
  if (type === 'warning') return 'border-[var(--fs-amber-border)]';
  return 'border-[var(--fs-green-border)] bg-[var(--fs-green-bg)]';
};

const AlertsPage = () => {
  const { t } = useTranslation();
  const { state, setState } = useApp();

  const markAllRead = () => setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, unread: false })) }));

  const renderTitle = (n) => n.titleKey ? t(n.titleKey) : n.title;
  const renderBody = (n) => n.bodyKey ? t(n.bodyKey) : n.body;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-5">
        <h2 className="text-lg font-bold">{t('alertsTitle')}</h2>
        <TbButton onClick={markAllRead}>{t('markAllRead')}</TbButton>
      </div>
      <div className="space-y-2">
        {state.notifications.map((n) => (
          <div key={n.id} className={`bg-[var(--fs-surface)] border rounded-[14px] px-4 py-3.5 flex gap-3 ${toneClass(n.type, n.unread)}`}>
            <div className="text-xl flex-shrink-0 mt-0.5">{n.icon}</div>
            <div className="flex-1">
              <div className="text-[13px] font-semibold mb-1">{renderTitle(n)}</div>
              <div className="text-xs text-[var(--fs-muted)] leading-relaxed">{renderBody(n)}</div>
              <div className="text-[10px] text-[var(--fs-muted2)] mt-1">{n.time}</div>
            </div>
            {n.unread && <div className="w-2 h-2 bg-[var(--fs-green)] rounded-full mt-1.5 flex-shrink-0 fs-ai-dot" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsPage;
