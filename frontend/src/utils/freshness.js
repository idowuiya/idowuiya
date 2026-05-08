// Food expiry / freshness utilities

export const dateAfter = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
};

export const daysLeft = (expiryISO) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryISO);
  exp.setHours(0, 0, 0, 0);
  return Math.round((exp - today) / 86400000);
};

export const expiryStatus = (expiryISO) => {
  const d = daysLeft(expiryISO);
  if (d <= 1) return 'urgent';
  if (d <= 4) return 'soon';
  return 'good';
};

export const expiryLabel = (expiryISO, t) => {
  const d = daysLeft(expiryISO);
  if (d < 0) return t ? t('expExpired', Math.abs(d)) : `Expired ${Math.abs(d)}d ago`;
  if (d === 0) return t ? t('expToday') : 'Use today!';
  if (d === 1) return t ? t('expTomorrow') : 'Tomorrow';
  if (d <= 4) return t ? t('expDaysShort', d) : `${d}d left`;
  return t ? t('expDays', d) : `${d} days`;
};

export const freshnessScore = (item) => {
  return Math.max(0, Math.min(100, Math.round((daysLeft(item.expiry) / item.maxDays) * 100)));
};

export const freshnessColor = (score) => {
  if (score >= 70) return '#22C55E';
  if (score >= 35) return '#F59E0B';
  return '#EF4444';
};

export const guessEmoji = (name) => {
  const lookups = {
    milk: '🥛', yog: '🫙', bread: '🍞', apple: '🍎', chick: '🍗', meat: '🥩',
    egg: '🥚', carrot: '🥕', spin: '🥬', cheese: '🧀', tom: '🍅', broc: '🥦',
    rice: '🍚', pasta: '🍝', salm: '🐟', butter: '🧈', onion: '🧅',
    garlic: '🧄', potato: '🥔', cucum: '🥒', lent: '🫘',
  };
  const n = (name || '').toLowerCase();
  for (const [key, emoji] of Object.entries(lookups)) {
    if (n.includes(key)) return emoji;
  }
  return '🥘';
};
