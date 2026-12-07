// Small wrappers around localStorage. Reading can fail if the stored
// JSON is broken, and writing can fail in private mode, so both are guarded.
export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing useful to do here, the app still works without saving.
  }
}
