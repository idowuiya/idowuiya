import React, { useEffect, useState } from 'react';
import { Download, X, Share2 } from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const DISMISS_KEY = 'freshsave_install_dismissed_at';
const DISMISS_DAYS = 14;
const SHOWN_AFTER_MS = 8000; // wait 8s before nudging

const isIOS = () => {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
};

const isInStandaloneMode = () => {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
};

const wasRecentlyDismissed = () => {
  const dismissed = loadFromStorage(DISMISS_KEY, 0);
  if (!dismissed) return false;
  const ms = Date.now() - Number(dismissed);
  return ms < DISMISS_DAYS * 24 * 60 * 60 * 1000;
};

const InstallPrompt = () => {
  const [deferred, setDeferred] = useState(null);
  const [show, setShow] = useState(false);
  const [iosTip, setIosTip] = useState(false);
  const { lang } = useTranslation();

  useEffect(() => {
    if (isInStandaloneMode() || wasRecentlyDismissed()) return undefined;

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferred(e);
      const tid = setTimeout(() => setShow(true), SHOWN_AFTER_MS);
      return () => clearTimeout(tid);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    let iosTimer;
    if (isIOS()) {
      iosTimer = setTimeout(() => { setIosTip(true); setShow(true); }, SHOWN_AFTER_MS);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      if (iosTimer) clearTimeout(iosTimer);
    };
  }, []);

  const dismiss = () => {
    setShow(false);
    saveToStorage(DISMISS_KEY, Date.now());
  };

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    try {
      await deferred.userChoice;
    } catch (err) {
      if (process.env.NODE_ENV !== 'production') {
        // eslint-disable-next-line no-console
        console.warn('[InstallPrompt] userChoice failed:', err);
      }
    }
    setDeferred(null);
    setShow(false);
  };

  if (!show) return null;

  const de = lang === 'de';
  const title = de ? 'FreshSave als App installieren' : 'Install FreshSave as an app';
  const sub = de ? 'Schneller Zugriff vom Startbildschirm \u2014 wie eine echte App.' : 'Quick access from your home screen \u2014 just like a native app.';
  const installLabel = de ? 'Installieren' : 'Install';
  const iosStep1 = de ? 'Tippe auf das Teilen-Symbol' : 'Tap the Share icon';
  const iosStep2 = de ? '\u201eZum Home-Bildschirm\u201c w\u00e4hlen' : 'Choose "Add to Home Screen"';
  const dismissLabel = de ? 'Sp\u00e4ter' : 'Later';

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-[var(--fs-surface)] border border-[var(--fs-green-border)] rounded-2xl shadow-2xl p-4 flex items-start gap-3" style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>
        <div className="w-11 h-11 rounded-xl bg-[var(--fs-green)] flex items-center justify-center text-2xl flex-shrink-0">🥦</div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-[var(--fs-text)] mb-0.5">{title}</div>
          <div className="text-xs text-[var(--fs-muted)] leading-relaxed mb-3">{sub}</div>
          {iosTip ? (
            <div className="text-xs text-[var(--fs-muted)] space-y-1 mb-3">
              <div className="flex items-center gap-1.5"><Share2 className="w-3.5 h-3.5 text-[var(--fs-green)]" />{iosStep1}</div>
              <div className="flex items-center gap-1.5"><Download className="w-3.5 h-3.5 text-[var(--fs-green)]" />{iosStep2}</div>
            </div>
          ) : (
            <button
              onClick={install}
              className="px-3 py-1.5 bg-[var(--fs-green)] text-[#0A1A0A] rounded-lg text-xs font-bold hover:bg-[#16A34A] transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> {installLabel}
            </button>
          )}
        </div>
        <button onClick={dismiss} aria-label={dismissLabel} className="w-7 h-7 rounded-lg text-[var(--fs-muted)] hover:text-[var(--fs-text)] hover:bg-[var(--fs-surface2)] flex items-center justify-center flex-shrink-0">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default InstallPrompt;
