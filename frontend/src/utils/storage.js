// Safe localStorage helpers
// Errors are logged only in development; silently ignored in production
// to avoid exposing internals or polluting the user console.

const isDev = process.env.NODE_ENV !== 'production';

const logError = (msg, err) => {
  if (isDev) {
    // eslint-disable-next-line no-console
    console.error(msg, err);
  }
};

export const loadFromStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    logError(`[storage] failed to load "${key}":`, err);
    return fallback;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    logError(`[storage] failed to save "${key}":`, err);
  }
};
