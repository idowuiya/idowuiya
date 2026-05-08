// Freshness utilities

export const getDaysUntilExpiry = (expirationDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expirationDate);
  exp.setHours(0, 0, 0, 0);
  const diff = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
  return diff;
};

export const getExpiryLabel = (expirationDate, t) => {
  const days = getDaysUntilExpiry(expirationDate);
  if (t) {
    if (days < 0) return t('expiredAgo', Math.abs(days));
    if (days === 0) return t('today');
    if (days === 1) return t('tomorrow');
    return t('daysLeft', days);
  }
  // Fallback (no translator passed)
  if (days < 0) return `Expired ${Math.abs(days)}d ago`;
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `${days} days left`;
};

export const getFreshnessPercent = (addedDate, expirationDate) => {
  const added = new Date(addedDate).getTime();
  const exp = new Date(expirationDate).getTime();
  const now = Date.now();
  if (now <= added) return 100;
  if (now >= exp) return 0;
  const total = exp - added;
  const left = exp - now;
  return Math.max(0, Math.min(100, (left / total) * 100));
};

export const getStatusFromDays = (days) => {
  if (days < 0) return 'wasted';
  if (days <= 0) return 'use-today';
  if (days <= 3) return 'expiring';
  return 'fresh';
};

export const getFreshnessColor = (percent) => {
  if (percent > 60) return '#22c55e'; // green
  if (percent > 30) return '#eab308'; // yellow
  if (percent > 10) return '#f97316'; // orange
  return '#ef4444'; // red
};

export const formatDateInput = (dateStr) => {
  // Convert yyyy-mm-dd to dd.mm.yyyy
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}.${m}.${y}`;
};

export const parseDateInput = (str) => {
  // dd.mm.yyyy -> yyyy-mm-dd
  if (!str) return '';
  const parts = str.split('.');
  if (parts.length !== 3) return '';
  const [d, m, y] = parts;
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
};
