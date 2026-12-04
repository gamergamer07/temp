/**
 * Purpose: show, save and load per-puzzle presets in the settings panel toolbar.
 * Inputs/outputs: preset CRUD actions -> settings restoration and persistence.
 * Dependencies: core/presets.js, browser DOM.
 */
import { loadPresets, savePreset, deletePreset } from '../core/presets.js';

export function initPresetManager({ getSettings, applySettings, getPuzzleId }) {
  const area = document.querySelector('[data-region="preset-manager"]');
  if (!area) return { refresh() {} };

  const select = area.querySelector('[data-role="preset-select"]');
  const saveBtn = area.querySelector('[data-action="save-preset"]');
  const loadBtn = area.querySelector('[data-action="load-preset"]');
  const delBtn  = area.querySelector('[data-action="delete-preset"]');

  saveBtn?.addEventListener('click', () => {
    const puzzleId = getPuzzleId();
    const name = window.prompt('Preset name:')?.trim();
    if (!name) return;
    savePreset(puzzleId, name, getSettings());
    refresh();
  });

  loadBtn?.addEventListener('click', () => {
    const puzzleId = getPuzzleId();
    const name = select?.value;
    if (!name) return;
    const presets = loadPresets(puzzleId);
    const preset = presets.find((p) => p.name === name);
    if (preset) applySettings(preset.settings);
  });

  delBtn?.addEventListener('click', () => {
    const puzzleId = getPuzzleId();
    const name = select?.value;
    if (!name) return;
    if (!window.confirm(`Delete preset "${name}"?`)) return;
    deletePreset(puzzleId, name);
    refresh();
  });

  function refresh() {
    const puzzleId = getPuzzleId();
    const presets = loadPresets(puzzleId);
    if (!select) return;
    select.replaceChildren();
    for (const p of presets) {
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = p.name;
      select.append(opt);
    }
  }

  return { refresh };
}
