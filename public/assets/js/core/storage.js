/**
 * Purpose: provide namespaced localStorage persistence with safe fallbacks.
 * Inputs/outputs: keys and JSON values -> stored, restored or removed data.
 * Dependencies: browser localStorage.
 */
const PREFIX = 'puzzleforge:';

export function saveLocal(key, value) {
  try {
    localStorage.setItem(
      PREFIX + key,
      JSON.stringify(value)
    );

    return true;
  } catch {
    return false;
  }
}

export function loadLocal(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key);

    return raw === null
      ? fallback
      : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function removeLocal(key) {
  try {
    localStorage.removeItem(PREFIX + key);
    return true;
  } catch {
    return false;
  }
}
