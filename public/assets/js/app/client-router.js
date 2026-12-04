/**
 * Purpose: keep the selected puzzle ID in the browser URL.
 * Inputs/outputs: URL query string and puzzle ID -> updated history entry.
 * Dependencies: browser URL and History APIs.
 */
export function puzzleFromUrl(fallback = 'word-search') {
  const url = new URL(window.location.href);
  return url.searchParams.get('puzzle') || fallback;
}

export function writePuzzleToUrl(puzzleId) {
  const url = new URL(window.location.href);
  url.searchParams.set('puzzle', puzzleId);
  window.history.replaceState({}, '', url);
}
