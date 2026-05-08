import React, { useRef, useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useApp } from '../state/AppContext';
import { aiChat } from '../utils/ai';
import { expiryLabel } from '../utils/freshness';

const AIPage = () => {
  const { t, lang } = useTranslation();
  const { state } = useApp();
  const [messages, setMessages] = useState([{ id: 'greet', role: 'assistant', content: t('aiGreeting') }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const scrollRef = useRef(null);
  const idRef = useRef(0);
  const nextId = () => `m${++idRef.current}`;

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');
    const userMsg = { id: nextId(), role: 'user', content: msg };
    const placeholderId = nextId();
    const updated = [...messages, userMsg];
    setMessages([...updated, { id: placeholderId, role: 'assistant', content: '' }]);
    setLoading(true);
    try {
      const fridgeStr = state.fridge.map((f) => `${f.name}(${expiryLabel(f.expiry, t)})`).join(', ');
      const sys = `You are FreshSave AI. The user's fridge contains: ${fridgeStr}. Be practical, friendly, concise. Reply in ${lang === 'de' ? 'German' : 'English'}. Max 150 words.`;
      const apiMessages = updated.map(({ role, content }) => ({ role, content }));
      const { text: reply, sessionId: newSid } = await aiChat({ messages: apiMessages, system: sys, lang, sessionId });
      setSessionId(newSid);
      setMessages([...updated, { id: placeholderId, role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages([...updated, { id: placeholderId, role: 'assistant', content: t('aiError') }]);
    } finally {
      setLoading(false);
      setTimeout(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, 80);
    }
  };

  const quickPrompts = [
    { icon: '🍳', label: t('qpRecipe'), msg: t('qpRecipeMsg') },
    { icon: '📅', label: t('qpPlan'), msg: t('qpPlanMsg') },
    { icon: '🌿', label: t('qpHerbs'), msg: t('qpHerbsMsg') },
    { icon: '🍗', label: t('qpChicken'), msg: t('qpChickenMsg') },
    { icon: '♻️', label: t('qpTips'), msg: t('qpTipsMsg') },
    { icon: '🧀', label: t('qpDairy'), msg: t('qpDairyMsg') },
  ];

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-5">{t('aiTitle')}</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[14px] flex flex-col h-[480px]">
          <div className="px-4 py-3.5 border-b border-[var(--fs-border)] flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-[var(--fs-purple)] fs-ai-dot" />
            <div className="text-[13px] font-bold">{t('aiPoweredBy')}</div>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3.5 flex flex-col gap-2.5 fs-scroll">
            {messages.map((m, i) => (
              <div key={m.id} className={`max-w-[86%] px-3 py-2.5 rounded-xl text-[13px] leading-relaxed whitespace-pre-wrap ${
                m.role === 'user'
                  ? 'bg-[var(--fs-green)] text-[#0A1A0A] self-end'
                  : 'bg-[var(--fs-surface2)] border border-[var(--fs-border)] self-start'
              }`}>
                {m.content}
                {loading && i === messages.length - 1 && m.role === 'assistant' && <span className="fs-blink-cursor" />}
              </div>
            ))}
          </div>
          <div className="p-3.5 border-t border-[var(--fs-border)] flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
              placeholder={t('aiInputPh')}
              disabled={loading}
              className="flex-1 px-3 py-2.5 bg-[var(--fs-surface2)] border border-[var(--fs-border)] rounded-[10px] text-[13px] text-[var(--fs-text)] outline-none focus:border-[var(--fs-green)] disabled:opacity-60"
            />
            <button onClick={() => send()} disabled={loading} className="px-4 bg-[var(--fs-green)] text-[#0A1A0A] rounded-[10px] text-[13px] font-bold hover:bg-[#16A34A] transition-colors disabled:opacity-60">↗</button>
          </div>
        </div>
        <div>
          <div className="text-[13px] font-bold mb-3.5">{t('quickPrompts')}</div>
          <div className="flex flex-col gap-2">
            {quickPrompts.map((qp) => (
              <button
                key={qp.label}
                onClick={() => send(qp.msg)}
                disabled={loading}
                className="px-3 py-2.5 bg-[var(--fs-surface)] border border-[var(--fs-border)] rounded-[10px] text-xs text-[var(--fs-muted)] hover:border-[var(--fs-green-border)] hover:bg-[var(--fs-green-bg)] hover:text-[var(--fs-green)] transition-colors flex items-center gap-2 text-left disabled:opacity-60"
              >
                <span>{qp.icon}</span>{qp.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPage;
