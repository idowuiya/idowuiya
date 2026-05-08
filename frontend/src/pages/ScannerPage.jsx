import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { Card, CardTitle } from '../components/freshsave/ui';
import { BARCODE_DB } from '../mock';
import { dateAfter } from '../utils/freshness';

const BKEYS = Object.keys(BARCODE_DB);

const ScannerPage = () => {
  const { t } = useTranslation();
  const { state, setState } = useApp();
  const [scanning, setScanning] = useState(false);
  const [hint, setHint] = useState(t('scanHint'));
  const [result, setResult] = useState(null);

  const startScan = () => {
    setScanning(true);
    setHint(t('scanScanning'));
    setTimeout(() => {
      setScanning(false);
      setHint(t('scanDetected'));
      showResult(BKEYS[Math.floor(Math.random() * BKEYS.length)]);
    }, 2300);
  };

  const showResult = (code) => {
    const p = BARCODE_DB[code] || { name: 'Unknown', emoji: '📦', qtyNum: 1, qtyUnit: 'pcs', cat: 'Pantry', days: 7 };
    setResult({ ...p, code, expiry: dateAfter(p.days) });
    setState((s) => ({
      ...s,
      scanHistory: [{ name: p.name, emoji: p.emoji, code: code.slice(-6), time: t('justNow') }, ...s.scanHistory].slice(0, 10),
    }));
  };

  const manual = () => {
    const code = window.prompt(t('manualPrompt'), '5000112546415');
    if (code) showResult(code);
  };

  const addToFridge = () => {
    if (!result) return;
    setState((s) => ({
      ...s,
      fridge: [...s.fridge, { id: Date.now(), name: result.name, qtyNum: result.qtyNum, qtyUnit: result.qtyUnit, cat: result.cat, expiry: result.expiry, emoji: result.emoji, maxDays: result.days }],
    }));
    setResult(null);
    setHint(t('scanHint'));
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-5">{t('scannerTitle')}</h2>
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-4">
        <Card>
          <CardTitle>{t('scanProductTitle')}</CardTitle>
          <div className="h-[180px] bg-[#050708] rounded-[10px] flex items-center justify-center relative overflow-hidden mb-4 border border-[var(--fs-border)]">
            <div className="absolute top-2.5 left-2.5 w-[22px] h-[22px] border-t-2 border-l-2 border-[var(--fs-green)] rounded-tl-[3px]" />
            <div className="absolute top-2.5 right-2.5 w-[22px] h-[22px] border-t-2 border-r-2 border-[var(--fs-green)] rounded-tr-[3px]" />
            <div className="absolute bottom-2.5 left-2.5 w-[22px] h-[22px] border-b-2 border-l-2 border-[var(--fs-green)] rounded-bl-[3px]" />
            <div className="absolute bottom-2.5 right-2.5 w-[22px] h-[22px] border-b-2 border-r-2 border-[var(--fs-green)] rounded-br-[3px]" />
            {scanning && <div className="fs-scan-line absolute w-[78%] h-0.5 bg-[var(--fs-green)] left-[11%]" style={{ boxShadow: '0 0 10px var(--fs-green)' }} />}
            <span className="text-[#4B5563] text-xs">{hint}</span>
          </div>
          <div className="flex gap-2 mb-3">
            <button onClick={startScan} disabled={scanning} className="flex-1 py-2.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-xs font-semibold hover:bg-[#16A34A] transition-colors disabled:opacity-60">{t('scanBarcodeBtn')}</button>
            <button onClick={manual} className="flex-1 py-2.5 border border-[var(--fs-border)] bg-[var(--fs-surface2)] text-[var(--fs-muted)] rounded-[10px] text-xs font-semibold hover:border-[var(--fs-border2)] hover:text-[var(--fs-text)] transition-colors">{t('scanManualBtn')}</button>
          </div>
          {result && (
            <div className="border border-[var(--fs-green-border)] bg-[var(--fs-green-bg)] rounded-[10px] p-3 flex items-center gap-3">
              <span className="text-2xl">{result.emoji}</span>
              <div className="flex-1">
                <div className="text-sm font-semibold">{result.name}</div>
                <div className="text-[11px] text-[var(--fs-muted)]">{t('scanExpiresIn')} {result.days} · {result.qtyNum}{result.qtyUnit} · {result.cat}</div>
              </div>
              <button onClick={addToFridge} className="px-3 py-2 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-xs font-bold hover:bg-[#16A34A]">{t('addToFridge')}</button>
            </div>
          )}
        </Card>
        <Card>
          <CardTitle>{t('recentlyScanned')}</CardTitle>
          {state.scanHistory.length === 0 ? (
            <div className="text-center py-6 text-[var(--fs-muted)] text-sm">{t('noScannedYet')}</div>
          ) : (
            state.scanHistory.slice(0, 6).map((s) => (
              <div key={`${s.code}-${s.time}-${s.name}`} className="flex items-center gap-2.5 py-2 border-b border-[var(--fs-border)] last:border-b-0 text-xs">
                <span className="text-base">{s.emoji}</span>
                <span className="flex-1">{s.name}</span>
                <span className="font-mono text-[10px] text-[var(--fs-muted2)]">···{s.code}</span>
                <span className="text-[10px] text-[var(--fs-muted2)]">{s.time}</span>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
};

export default ScannerPage;
