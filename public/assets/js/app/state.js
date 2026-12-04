/**
 * Purpose: hold serialisable application state and notify subscribers.
 * Inputs/outputs: state patches -> cloned state snapshots.
 * Dependencies: browser structuredClone support.
 */
const initialState = {
  puzzleId: 'word-search',
  difficulty: 'medium',
  settings: {},
  seed: 'puzzleforge-1',
  seedCounter: 1,
  lockSeed: false,
  showSolution: false,
  zoom: 0.75,
  theme: 'light',
  generating: false,
  error: '',
};

let state = Object.freeze(structuredClone(initialState));
const listeners = new Set();

export function getState() {
  return structuredClone(state);
}

export function setState(patch) {
  state = Object.freeze({
    ...state,
    ...structuredClone(patch),
  });

  const snapshot = getState();

  for (const listener of listeners) {
    listener(snapshot);
  }

  return snapshot;
}

export function subscribe(listener) {
  listeners.add(listener);

  return function unsubscribe() {
    listeners.delete(listener);
  };
}

export function resetState() {
  state = Object.freeze(structuredClone(initialState));

  const snapshot = getState();

  for (const listener of listeners) {
    listener(snapshot);
  }

  return snapshot;
}
