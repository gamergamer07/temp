/**
 * Purpose: save and retrieve per-puzzle setting presets in localStorage.
 * Inputs/outputs: puzzle ID and settings -> stored and retrieved preset lists.
 * Dependencies: core/storage.js.
 */
import { loadLocal, saveLocal } from './storage.js';

const STORE = 'presets';

/**
 * Load all presets for a puzzle type.
 * @param {string} puzzleId
 * @returns {{ name: string, settings: object }[]}
 */
export function loadPresets(puzzleId) {
  const all = loadLocal(STORE, {});
  return all[puzzleId] ?? [];
}

/**
 * Save a named preset for a puzzle type.
 * @param {string} puzzleId
 * @param {string} name
 * @param {object} settings
 */
export function savePreset(puzzleId, name, settings) {
  if (!puzzleId || !name) {
    throw new Error('Puzzle ID and preset name are required.');
  }
  const all = loadLocal(STORE, {});
  const list = all[puzzleId] ?? [];
  const existing = list.findIndex((p) => p.name === name);
  const entry = { name, settings: structuredClone(settings) };
  if (existing >= 0) {
    list[existing] = entry;
  } else {
    list.push(entry);
  }
  all[puzzleId] = list;
  saveLocal(STORE, all);
}

/**
 * Delete a named preset.
 * @param {string} puzzleId
 * @param {string} name
 */
export function deletePreset(puzzleId, name) {
  const all = loadLocal(STORE, {});
  const list = all[puzzleId] ?? [];
  all[puzzleId] = list.filter((p) => p.name !== name);
  saveLocal(STORE, all);
}
