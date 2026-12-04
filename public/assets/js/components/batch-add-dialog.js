/**
 * Purpose: let the user batch-generate N puzzles and add them to the book.
 * Inputs/outputs: form choices -> batchGenerate() entries passed to onAdd.
 * Dependencies: core/book-builder.js, browser DOM.
 */
import { batchGenerate } from '../core/book-builder.js';

export function initBatchAddDialog({ onAdd }) {
  const dialog = document.querySelector('[data-region="batch-dialog"]');
  if (!dialog) return { open() {} };

  const form      = dialog.querySelector('[data-role="batch-form"]');
  const closeBtn  = dialog.querySelector('[data-action="close-batch"]');
  const addBtn    = dialog.querySelector('[data-action="confirm-batch"]');
  const status    = dialog.querySelector('[data-role="batch-status"]');

  let _puzzleId = '';
  let _settings = {};
  let _difficulty = 'medium';

  closeBtn?.addEventListener('click', close);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  addBtn?.addEventListener('click', () => {
    const count = Math.max(1, Math.min(100,
      Number(form?.elements.namedItem('batchCount')?.value || 1)));
    const seedBase = form?.elements.namedItem('seedBase')?.value || 'book';

    const entries = batchGenerate({
      puzzleId: _puzzleId,
      settings: _settings,
      difficulty: _difficulty,
      count,
      seedBase,
    });

    onAdd(entries);
    close();
    if (status) status.textContent = `${count} puzzles added.`;
  });

  function open(puzzleId, settings, difficulty) {
    _puzzleId = puzzleId;
    _settings = settings;
    _difficulty = difficulty;
    dialog.removeAttribute('hidden');
    dialog.setAttribute('aria-modal', 'true');
  }

  function close() {
    dialog.setAttribute('hidden', '');
    dialog.removeAttribute('aria-modal');
  }

  return { open };
}
