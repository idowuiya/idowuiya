import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import LanguageToggle from '../components/LanguageToggle';

const Tabs = ({ tab, setTab, t }) => (
  <div className="flex bg-[var(--fs-surface2)] rounded-[10px] p-[3px] mb-7">
    {[['login', t('signIn')], ['signup', t('createAccount')]].map(([key, label]) => (
      <button
        key={key}
        onClick={() => setTab(key)}
        className={`flex-1 py-2.5 text-[13px] font-medium rounded-[7px] transition-colors ${
          tab === key ? 'bg-[var(--fs-surface3)] text-[var(--fs-text)]' : 'text-[var(--fs-muted)]'
        }`}
      >
        {label}
      </button>
    ))}
  </div>
);

const Field = ({ label, ...rest }) => (
  <div className="mb-4">
    <label className="block text-[11px] font-semibold text-[var(--fs-muted)] mb-1.5 uppercase tracking-wider">{label}</label>
    <input
      {...rest}
      className="w-full px-3.5 py-2.5 text-sm bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[10px] text-[var(--fs-text)] focus:outline-none focus:border-[var(--fs-green)] placeholder:text-[var(--fs-muted2)]"
    />
  </div>
);

const PlanGrid = ({ value, onChange, t }) => {
  const plans = [
    { id: 'free', name: t('planFree'), price: '€0/mo' },
    { id: 'pro', name: t('planPro'), price: '€49/mo' },
    { id: 'biz', name: t('planBiz'), price: '€199/mo' },
  ];
  return (
    <div className="grid grid-cols-3 gap-2 mt-1.5">
      {plans.map((p) => {
        const sel = value === p.id;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className={`border rounded-[10px] py-2.5 px-1.5 text-center transition-colors ${
              sel ? 'border-[var(--fs-green)] bg-[var(--fs-green-bg)]' : 'border-[var(--fs-border)] hover:border-[var(--fs-border2)]'
            }`}
          >
            <div className={`text-xs font-semibold ${sel ? 'text-[var(--fs-green)]' : 'text-[var(--fs-text)]'}`}>{p.name}</div>
            <div className="text-[10px] text-[var(--fs-muted)] mt-0.5">{p.price}</div>
          </button>
        );
      })}
    </div>
  );
};

const GoogleIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
);

const AuthScreen = () => {
  const { t } = useTranslation();
  const { update, updateUser } = useApp();
  const [tab, setTab] = useState('login');
  const [plan, setPlan] = useState('pro');
  const [login, setLogin] = useState({ email: '', password: '' });
  const [signup, setSignup] = useState({ fn: '', ln: '', email: '', company: '', password: '' });

  const handleLogin = (e) => {
    e?.preventDefault?.();
    const email = login.email || 'anna@restaurant.de';
    const namePart = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    const initials = namePart.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
    updateUser({ name: namePart, email, initials });
    update({ authed: true });
  };

  const handleSignup = (e) => {
    e?.preventDefault?.();
    const fn = signup.fn || 'Anna';
    const ln = signup.ln || 'Müller';
    const email = signup.email || 'anna@restaurant.de';
    const initials = (fn[0] + (ln[0] || '')).toUpperCase();
    updateUser({ name: `${fn} ${ln}`, email, initials, plan, company: signup.company || 'Restaurant Seehof' });
    update({ authed: true });
  };

  return (
    <div className="min-h-screen bg-[var(--fs-bg)] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute -top-52 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(34,197,94,.12) 0%, transparent 65%)' }} />
      <div className="absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(168,85,247,.08) 0%, transparent 65%)' }} />

      <div className="absolute top-5 right-5 z-10"><LanguageToggle /></div>

      <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[20px] w-full max-w-[420px] p-9 relative z-10">
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-11 h-11 bg-[var(--fs-green)] rounded-xl flex items-center justify-center text-xl">🥦</div>
          <div className="text-[22px] font-extrabold">{t('brand')}</div>
          <span className="text-[9px] font-semibold bg-[var(--fs-green-bg)] text-[var(--fs-green)] border border-[var(--fs-green-border)] px-2 py-0.5 rounded-full tracking-wider">v4 {t('proLabel')}</span>
        </div>

        <Tabs tab={tab} setTab={setTab} t={t} />

        {tab === 'login' ? (
          <form onSubmit={handleLogin}>
            <div className="text-xl font-bold mb-1.5">{t('authWelcome')}</div>
            <div className="text-[13px] text-[var(--fs-muted)] mb-6 leading-relaxed">{t('authWelcomeSub')}</div>
            <Field label={t('emailLabel')} type="email" placeholder={t('emailPh')} value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} />
            <Field label={t('passwordLabel')} type="password" placeholder={t('passwordPh')} value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} />
            <button type="submit" className="w-full py-3 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-sm font-bold hover:bg-[#16A34A] transition-colors mt-2">{t('signInBtn')}</button>
            <div className="text-center text-xs text-[var(--fs-muted2)] my-5 relative">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-[var(--fs-border)]" />
              <span className="bg-[var(--fs-surface)] px-3 relative">{t('orContinue')}</span>
            </div>
            <button type="button" onClick={handleLogin} className="w-full py-2.5 border border-[var(--fs-border)] rounded-[10px] text-[13px] bg-[var(--fs-surface2)] hover:border-[var(--fs-border2)] hover:bg-[var(--fs-surface3)] transition-colors flex items-center justify-center gap-2">
              <GoogleIcon /> Google
            </button>
            <div className="text-[11px] text-[var(--fs-muted)] text-center mt-6 leading-relaxed">
              {t('noAccount')} <button type="button" onClick={() => setTab('signup')} className="text-[var(--fs-green)] hover:underline">{t('signUpFree')}</button> · <a href="#" className="text-[var(--fs-green)] hover:underline">{t('forgotPassword')}</a>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <div className="text-xl font-bold mb-1.5">{t('createYour')}</div>
            <div className="text-[13px] text-[var(--fs-muted)] mb-6 leading-relaxed">{t('authTrial')}</div>
            <div className="grid grid-cols-2 gap-2.5">
              <Field label={t('firstName')} placeholder={t('firstPh')} value={signup.fn} onChange={(e) => setSignup({ ...signup, fn: e.target.value })} />
              <Field label={t('lastName')} placeholder={t('lastPh')} value={signup.ln} onChange={(e) => setSignup({ ...signup, ln: e.target.value })} />
            </div>
            <Field label={t('workEmail')} type="email" placeholder={t('workEmailPh')} value={signup.email} onChange={(e) => setSignup({ ...signup, email: e.target.value })} />
            <Field label={t('company')} placeholder={t('companyPh')} value={signup.company} onChange={(e) => setSignup({ ...signup, company: e.target.value })} />
            <Field label={t('passwordLabel')} type="password" placeholder={t('newPasswordPh')} value={signup.password} onChange={(e) => setSignup({ ...signup, password: e.target.value })} />
            <div className="mb-4">
              <label className="block text-[11px] font-semibold text-[var(--fs-muted)] mb-1.5 uppercase tracking-wider">{t('choosePlan')}</label>
              <PlanGrid value={plan} onChange={setPlan} t={t} />
            </div>
            <button type="submit" className="w-full py-3 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-sm font-bold hover:bg-[#16A34A] transition-colors mt-2">{t('startTrial')}</button>
            <div className="text-[11px] text-[var(--fs-muted)] text-center mt-6">
              {t('alreadyHave')} <button type="button" onClick={() => setTab('login')} className="text-[var(--fs-green)] hover:underline">{t('signIn')}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthScreen;
