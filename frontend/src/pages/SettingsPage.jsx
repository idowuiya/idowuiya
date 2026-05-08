import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';

const SubNavItem = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full text-left px-3 py-2.5 text-[13px] cursor-pointer rounded-[7px] transition-colors ${
      active ? 'bg-[var(--fs-green-bg)] text-[var(--fs-green)] font-medium' : 'text-[var(--fs-muted)] hover:bg-[var(--fs-surface2)] hover:text-[var(--fs-text)]'
    }`}
  >
    {children}
  </button>
);

const Toggle = ({ on, onClick }) => (
  <button type="button" onClick={onClick} className={`fs-toggle ${on ? 'on' : ''}`} aria-pressed={on}>
    <div className="fs-toggle-knob" />
  </button>
);

const Row = ({ label, sub, control }) => (
  <div className="flex items-center justify-between py-3 border-b border-[var(--fs-border)] last:border-b-0">
    <div>
      <div className="text-[13px]">{label}</div>
      {sub && <div className="text-[11px] text-[var(--fs-muted)] mt-0.5">{sub}</div>}
    </div>
    {control}
  </div>
);

const SettingsPage = () => {
  const { t } = useTranslation();
  const { state, updateUser, setState } = useApp();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({
    fn: state.user.name.split(' ')[0] || '',
    ln: state.user.name.split(' ').slice(1).join(' ') || '',
    email: state.user.email,
    company: state.user.company || '',
  });

  const toggleNotif = (key) => setState((s) => ({ ...s, toggles: { ...s.toggles, [key]: !s.toggles[key] } }));

  const saveProfile = () => {
    const initials = ((form.fn[0] || '') + (form.ln[0] || '')).toUpperCase();
    updateUser({ name: `${form.fn} ${form.ln}`.trim(), email: form.email, initials, company: form.company });
    window.alert(t('profileSaved'));
  };

  const inputCls = 'w-full px-3 py-2 mt-1 text-[13px] bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[10px] text-[var(--fs-text)] focus:outline-none focus:border-[var(--fs-green)]';
  const labelCls = 'block text-[11px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider';

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-5">{t('settingsTitle')}</h2>
      <div className="grid lg:grid-cols-[1fr_2.5fr] gap-4">
        <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-2 h-fit space-y-1">
          <SubNavItem active={tab === 'profile'} onClick={() => setTab('profile')}>{t('spProfile')}</SubNavItem>
          <SubNavItem active={tab === 'plan'} onClick={() => setTab('plan')}>{t('spPlan')}</SubNavItem>
          <SubNavItem active={tab === 'notifs'} onClick={() => setTab('notifs')}>{t('spNotifs')}</SubNavItem>
          <SubNavItem active={tab === 'prefs'} onClick={() => setTab('prefs')}>{t('spPrefs')}</SubNavItem>
          <SubNavItem active={tab === 'data'} onClick={() => setTab('data')}>{t('spData')}</SubNavItem>
        </div>
        <div>
          {tab === 'profile' && (
            <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-6">
              <div className="text-sm font-bold mb-4">{t('yourProfile')}</div>
              <div className="w-16 h-16 bg-[var(--fs-green-bg)] border-[1.5px] border-[var(--fs-green-border)] rounded-full flex items-center justify-center text-2xl font-extrabold text-[var(--fs-green)] mb-4">{state.user.initials}</div>
              <div className="grid grid-cols-2 gap-2.5 mb-3">
                <div><label className={labelCls}>{t('firstName')}</label><input className={inputCls} value={form.fn} onChange={(e) => setForm({ ...form, fn: e.target.value })} /></div>
                <div><label className={labelCls}>{t('lastName')}</label><input className={inputCls} value={form.ln} onChange={(e) => setForm({ ...form, ln: e.target.value })} /></div>
              </div>
              <div className="mb-3"><label className={labelCls}>{t('emailLabel')}</label><input className={inputCls} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div className="mb-5"><label className={labelCls}>{t('company')}</label><input className={inputCls} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
              <button onClick={saveProfile} className="px-4 py-2.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-semibold hover:bg-[#16A34A]">{t('saveChanges')}</button>
            </div>
          )}
          {tab === 'plan' && (
            <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-6">
              <div className="text-sm font-bold mb-4">{t('currentPlan')}</div>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-[var(--fs-green-bg)] text-[var(--fs-green)] border border-[var(--fs-green-border)]">{t('proPlanBadge')}</span>
                <span className="text-xs text-[var(--fs-muted)]">{t('planRenews')}</span>
              </div>
              <div className="text-[11px] font-semibold text-[var(--fs-muted)] uppercase tracking-wider mb-3">{t('whatsIncluded')}</div>
              <div className="space-y-2 mb-5">
                {[t('planF1'), t('planF2'), t('planF3'), t('planF4'), t('planF5')].map((feat) => (
                  <div key={feat} className="text-[13px] flex gap-2"><span className="text-[var(--fs-green)]">✓</span>{feat}</div>
                ))}
              </div>
              <div className="flex gap-2 flex-wrap">
                <button className="px-4 py-2.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-semibold hover:bg-[#16A34A]">{t('upgradeBiz')}</button>
                <button className="px-4 py-2.5 border border-[var(--fs-red-border)] text-[var(--fs-red)] rounded-[10px] text-[13px] font-semibold hover:bg-[var(--fs-red-bg)]">{t('cancelSub')}</button>
              </div>
            </div>
          )}
          {tab === 'notifs' && (
            <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-6">
              <div className="text-sm font-bold mb-4">{t('notifSettings')}</div>
              <Row label={t('notifExpiry')} sub={t('notifExpirySub')} control={<Toggle on={state.toggles.expiryAlert} onClick={() => toggleNotif('expiryAlert')} />} />
              <Row label={t('notifDigest')} sub={t('notifDigestSub')} control={<Toggle on={state.toggles.digest} onClick={() => toggleNotif('digest')} />} />
              <Row label={t('notifRecipes')} sub={t('notifRecipesSub')} control={<Toggle on={state.toggles.recipeSugg} onClick={() => toggleNotif('recipeSugg')} />} />
              <Row label={t('notifWeekly')} sub={t('notifWeeklySub')} control={<Toggle on={state.toggles.weeklyReport} onClick={() => toggleNotif('weeklyReport')} />} />
              <Row label={t('notifShopping')} sub={t('notifShoppingSub')} control={<Toggle on={state.toggles.shoppingReminder} onClick={() => toggleNotif('shoppingReminder')} />} />
            </div>
          )}
          {tab === 'prefs' && (
            <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-6">
              <div className="text-sm font-bold mb-4">{t('appPrefs')}</div>
              <Row label={t('prefAlertThr')} sub={t('prefAlertThrSub')} control={<select className="px-2.5 py-1.5 text-xs bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[7px] text-[var(--fs-text)]"><option>{t('thr1')}</option><option>{t('thr2')}</option><option>{t('thr3')}</option></select>} />
              <Row label={t('prefCurrency')} sub={t('prefCurrencySub')} control={<select className="px-2.5 py-1.5 text-xs bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[7px] text-[var(--fs-text)]"><option>€ EUR</option><option>$ USD</option><option>£ GBP</option></select>} />
              <Row label={t('prefAuto')} sub={t('prefAutoSub')} control={<Toggle on={state.toggles.autoRecipes} onClick={() => toggleNotif('autoRecipes')} />} />
            </div>
          )}
          {tab === 'data' && (
            <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] p-6">
              <div className="text-sm font-bold mb-4">{t('dataPrivacy')}</div>
              <div className="text-[13px] text-[var(--fs-muted)] mb-4 leading-relaxed">{t('dataNote')}</div>
              <div className="flex gap-2 flex-wrap">
                <button className="px-4 py-2.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-semibold hover:bg-[#16A34A]">{t('exportData')}</button>
                <button className="px-4 py-2.5 border border-[var(--fs-red-border)] text-[var(--fs-red)] rounded-[10px] text-[13px] font-semibold hover:bg-[var(--fs-red-bg)]">{t('deleteAccount')}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
