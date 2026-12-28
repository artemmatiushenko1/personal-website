import 'server-only';

const MAX_AGE = 60 * 60 * 1000;

// Kept on `globalThis`, which outlives this module when the development
// server reloads it
const getEntries = () => (globalThis.firestoreDevCache ??= new Map());

/**
 * While developing, remembers what `read` returns for an hour, because pages
 * are rendered again on every load and would use up the Firestore quota.
 * Builds always read the database.
 */
export const withDevCache = (key, read) => {
  if (process.env.NODE_ENV !== 'development') {
    return read();
  }

  const entries = getEntries();
  const saved = entries.get(key);
  if (saved && Date.now() - saved.savedAt < MAX_AGE) {
    return saved.result;
  }

  // The promise is saved, so simultaneous reads share one request
  const entry = { result: read(), savedAt: Date.now() };
  entries.set(key, entry);
  // Errors are not remembered, so the next load tries again
  entry.result.catch(() => {
    if (entries.get(key) === entry) {
      entries.delete(key);
    }
  });

  return entry.result;
};

export const clearDevCache = () => getEntries().clear();
