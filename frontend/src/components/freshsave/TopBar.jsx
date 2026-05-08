import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import LanguageToggle from '../LanguageToggle';
import { TbButton } from './ui';

const PAGE_TITLES = {
  dashboard: 'navDashboard',
  fridge: 'navFridge',
  scanner: 'navScanner',
  mealplan: 'navMealPlan',
  shopping: 'navShopping',
  tracker: 'navTracker',
  ai: 'navAI',
  alerts: 'navAlerts',
  settings: 'navSettings',
};

const TopBar = ({ active, onNav, search, setSearch }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-[var(--fs-surface)] border-b border-[var(--fs-border)] px-6 py-3 flex items-center gap-2.5 flex-shrink-0">
      <div className="text-base font-bold flex-1 truncate">{t(PAGE_TITLES[active] || 'navDashboard')}</div>
      <div className="hidden md:flex items-center gap-2 bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[10px] px-3 py-1.5 flex-1 max-w-[280px]">
        <span className="text-[var(--fs-muted2)] text-xs">🔍</span>
        <input
          type="text"
          placeholder={t('searchFridge')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none text-xs text-[var(--fs-text)] outline-none w-full placeholder:text-[var(--fs-muted2)]"
        />
      </div>
      <TbButton onClick={() => onNav('scanner')}>{t('tbScan')}</TbButton>
      <TbButton variant="primary" onClick={() => onNav('ai')}>{t('tbAskAI')}</TbButton>
      <LanguageToggle />
    </div>
  );
};

export default TopBar;
