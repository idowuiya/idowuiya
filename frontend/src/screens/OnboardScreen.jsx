import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import LanguageToggle from '../components/LanguageToggle';

const ProgressPips = ({ step }) => (
  <div className="flex gap-1.5 mb-8">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className={`flex-1 h-1 rounded-full transition-colors ${i <= step ? 'bg-[var(--fs-green)]' : 'bg-[var(--fs-border)]'}`} />
    ))}
  </div>
);

const Option = ({ icon, title, sub, sel, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center gap-3.5 px-4 py-3 border rounded-[14px] cursor-pointer transition-colors text-left ${
      sel ? 'border-[var(--fs-green)] bg-[var(--fs-green-bg)]' : 'border-[var(--fs-border)] hover:border-[var(--fs-border2)]'
    }`}
  >
    <div className="text-xl w-8 text-center">{icon}</div>
    <div>
      <div className={`text-sm font-medium ${sel ? 'text-[var(--fs-green)]' : 'text-[var(--fs-text)]'}`}>{title}</div>
      <div className="text-[11px] text-[var(--fs-muted)] mt-0.5">{sub}</div>
    </div>
  </button>
);

const Tag = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-3.5 py-1.5 border rounded-full text-xs cursor-pointer transition-colors ${
      active ? 'border-[var(--fs-green)] bg-[var(--fs-green-bg)] text-[var(--fs-green)]' : 'border-[var(--fs-border)] text-[var(--fs-muted)] hover:border-[var(--fs-border2)]'
    }`}
  >
    {children}
  </button>
);

const OnboardScreen = () => {
  const { t } = useTranslation();
  const { update } = useApp();
  const [step, setStep] = useState(0);
  const [kitchen, setKitchen] = useState('home');
  const [tags, setTags] = useState(new Set(['meat', 'dairy', 'veg', 'pantry']));
  const [alertThr, setAlertThr] = useState('2d');

  const toggleTag = (k) => {
    const next = new Set(tags);
    if (next.has(k)) next.delete(k); else next.add(k);
    setTags(next);
  };

  const enterApp = () => update({ onboarded: true });

  return (
    <div className="min-h-screen bg-[var(--fs-bg)] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(34,197,94,.08) 0%, transparent 65%)' }} />
      </div>
      <div className="absolute top-5 right-5 z-10"><LanguageToggle /></div>

      <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[20px] w-full max-w-[480px] p-9 relative z-10">
        <ProgressPips step={step} />

        {step === 0 && (
          <>
            <div className="text-3xl mb-3">👋</div>
            <div className="text-xl font-bold mb-1.5">{t('obWelcome')}</div>
            <div className="text-[13px] text-[var(--fs-muted)] mb-6 leading-relaxed">{t('obWelcomeSub')}</div>
            <div className="flex flex-col gap-2 mb-6">
              <Option icon="🏠" title={t('obHome')} sub={t('obHomeSub')} sel={kitchen === 'home'} onClick={() => setKitchen('home')} />
              <Option icon="🍽️" title={t('obRestaurant')} sub={t('obRestaurantSub')} sel={kitchen === 'restaurant'} onClick={() => setKitchen('restaurant')} />
              <Option icon="🏢" title={t('obCanteen')} sub={t('obCanteenSub')} sel={kitchen === 'canteen'} onClick={() => setKitchen('canteen')} />
              <Option icon="🏨" title={t('obHotel')} sub={t('obHotelSub')} sel={kitchen === 'hotel'} onClick={() => setKitchen('hotel')} />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setStep(1)} className="flex-1 py-2.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-semibold hover:bg-[#16A34A] transition-colors">{t('continue')}</button>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="text-3xl mb-3">🥗</div>
            <div className="text-xl font-bold mb-1.5">{t('obStoreTitle')}</div>
            <div className="text-[13px] text-[var(--fs-muted)] mb-6 leading-relaxed">{t('obStoreSub')}</div>
            <div className="flex flex-wrap gap-2 mb-6">
              <Tag active={tags.has('meat')} onClick={() => toggleTag('meat')}>🥩 {t('catMeat')}</Tag>
              <Tag active={tags.has('dairy')} onClick={() => toggleTag('dairy')}>🥛 {t('catDairy')}</Tag>
              <Tag active={tags.has('veg')} onClick={() => toggleTag('veg')}>🥬 {t('catProduce')}</Tag>
              <Tag active={tags.has('fruit')} onClick={() => toggleTag('fruit')}>🍎 Fruit</Tag>
              <Tag active={tags.has('bakery')} onClick={() => toggleTag('bakery')}>🍞 {t('catBakery')}</Tag>
              <Tag active={tags.has('pantry')} onClick={() => toggleTag('pantry')}>🥫 {t('catPantry')}</Tag>
              <Tag active={tags.has('frozen')} onClick={() => toggleTag('frozen')}>🧊 {t('catFrozen')}</Tag>
              <Tag active={tags.has('bev')} onClick={() => toggleTag('bev')}>🍷 {t('catBeverage')}</Tag>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setStep(0)} className="flex-1 py-2.5 border border-[var(--fs-border)] text-[var(--fs-muted)] rounded-[10px] text-[13px] font-semibold hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)] transition-colors">{t('back')}</button>
              <button onClick={() => setStep(2)} className="flex-1 py-2.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-semibold hover:bg-[#16A34A] transition-colors">{t('continue')}</button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="text-3xl mb-3">🔔</div>
            <div className="text-xl font-bold mb-1.5">{t('obAlertsTitle')}</div>
            <div className="text-[13px] text-[var(--fs-muted)] mb-6 leading-relaxed">{t('obAlertsSub')}</div>
            <div className="flex flex-col gap-2 mb-6">
              <Option icon="⚡" title={t('obSameDay')} sub={t('obSameDaySub')} sel={alertThr === '0d'} onClick={() => setAlertThr('0d')} />
              <Option icon="📅" title={t('ob2Days')} sub={t('ob2DaysSub')} sel={alertThr === '2d'} onClick={() => setAlertThr('2d')} />
              <Option icon="📆" title={t('ob3Days')} sub={t('ob3DaysSub')} sel={alertThr === '3d'} onClick={() => setAlertThr('3d')} />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setStep(1)} className="flex-1 py-2.5 border border-[var(--fs-border)] text-[var(--fs-muted)] rounded-[10px] text-[13px] font-semibold hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)] transition-colors">{t('back')}</button>
              <button onClick={() => setStep(3)} className="flex-1 py-2.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-semibold hover:bg-[#16A34A] transition-colors">{t('continue')}</button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="text-3xl mb-3">🎉</div>
            <div className="text-xl font-bold mb-1.5">{t('obDoneTitle')}</div>
            <div className="text-[13px] text-[var(--fs-muted)] mb-6 leading-relaxed">{t('obDoneSub')}</div>
            <div className="bg-[var(--fs-green-bg)] border border-[var(--fs-green-border)] rounded-[10px] p-4 mb-6">
              <div className="text-[11px] font-semibold text-[var(--fs-green)] mb-2 uppercase tracking-wider">{t('obDoneListLabel')}</div>
              <div className="flex flex-col gap-1.5">
                <div className="text-[13px] flex gap-2"><span>🥦</span>{t('obDoneItem1')}</div>
                <div className="text-[13px] flex gap-2"><span>🚨</span>{t('obDoneItem2')}</div>
                <div className="text-[13px] flex gap-2"><span>✦</span>{t('obDoneItem3')}</div>
              </div>
            </div>
            <button onClick={enterApp} className="w-full py-3.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-sm font-bold hover:bg-[#16A34A] transition-colors">{t('enterApp')}</button>
          </>
        )}
      </div>
    </div>
  );
};

export default OnboardScreen;
