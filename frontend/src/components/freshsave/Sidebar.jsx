import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { useApp } from '../../state/AppContext';

const SidebarItem = ({ icon, label, active, badge, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center gap-2.5 px-5 py-2 text-[13px] cursor-pointer transition-colors border-l-2 text-left ${
      active
        ? 'text-[var(--fs-green)] bg-[var(--fs-green-bg)] border-[var(--fs-green)] font-medium'
        : 'text-[var(--fs-muted)] border-transparent hover:bg-[var(--fs-surface2)] hover:text-[var(--fs-text)]'
    }`}
  >
    <span className="text-sm w-[18px] text-center">{icon}</span>
    {label}
    {badge != null && badge > 0 && (
      <span className="ml-auto bg-[var(--fs-red)] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">{badge}</span>
    )}
  </button>
);

const Section = ({ children }) => (
  <div className="text-[9px] font-bold text-[var(--fs-muted2)] uppercase tracking-widest px-5 pt-2.5 pb-1">{children}</div>
);

const Sidebar = ({ active, onNav, onSignOut }) => {
  const { t } = useTranslation();
  const { state } = useApp();
  const unread = state.notifications.filter((n) => n.unread).length;

  return (
    <aside className="w-[232px] bg-[var(--fs-surface)] border-r border-[var(--fs-border)] flex flex-col flex-shrink-0 min-h-screen">
      <div className="flex items-center gap-2.5 px-5 py-5 pb-4 border-b border-[var(--fs-border)]">
        <div className="w-[30px] h-[30px] bg-[var(--fs-green)] rounded-lg flex items-center justify-center text-sm">🥦</div>
        <div>
          <div className="text-[15px] font-extrabold">{t('brand')}</div>
          <div className="text-[9px] text-[var(--fs-green)] font-semibold tracking-wider uppercase">{t('proLabel')}</div>
        </div>
      </div>
      <nav className="flex-1 py-3">
        <Section>{t('sectionOverview')}</Section>
        <SidebarItem icon="📊" label={t('navDashboard')} active={active === 'dashboard'} onClick={() => onNav('dashboard')} />
        <Section>{t('sectionManage')}</Section>
        <SidebarItem icon="🧊" label={t('navFridge')} active={active === 'fridge'} onClick={() => onNav('fridge')} />
        <SidebarItem icon="📷" label={t('navScanner')} active={active === 'scanner'} onClick={() => onNav('scanner')} />
        <SidebarItem icon="📅" label={t('navMealPlan')} active={active === 'mealplan'} onClick={() => onNav('mealplan')} />
        <SidebarItem icon="🛒" label={t('navShopping')} active={active === 'shopping'} onClick={() => onNav('shopping')} />
        <Section>{t('sectionAnalytics')}</Section>
        <SidebarItem icon="📈" label={t('navTracker')} active={active === 'tracker'} onClick={() => onNav('tracker')} />
        <SidebarItem icon="✦" label={t('navAI')} active={active === 'ai'} onClick={() => onNav('ai')} />
        <Section>{t('sectionAccount')}</Section>
        <SidebarItem icon="🔔" label={t('navAlerts')} badge={unread} active={active === 'alerts'} onClick={() => onNav('alerts')} />
        <SidebarItem icon="⚙️" label={t('navSettings')} active={active === 'settings'} onClick={() => onNav('settings')} />
      </nav>
      <div className="p-5 border-t border-[var(--fs-border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-[30px] h-[30px] bg-[var(--fs-green-bg)] border border-[var(--fs-green-border)] rounded-full flex items-center justify-center text-xs font-bold text-[var(--fs-green)] flex-shrink-0">{state.user.initials}</div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-medium text-[var(--fs-text)] truncate">{state.user.name}</div>
            <div className="text-[10px] text-[var(--fs-muted)] truncate">{state.user.email}</div>
          </div>
        </div>
        <button onClick={onSignOut} className="text-[11px] text-[var(--fs-muted)] mt-2 hover:text-[var(--fs-red)] transition-colors flex items-center gap-1">
          {t('signOut')}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
