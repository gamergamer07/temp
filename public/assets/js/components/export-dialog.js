/**
 * Purpose: provide a modal export dialog for print-PDF and SVG export.
 * Inputs/outputs: user export choice -> printBook() or downloadSvg() calls.
 * Dependencies: browser DOM, core/export-print.js, core/export-svg.js.
 */
import { printBook } from '../core/export-print.js';
import { downloadSvg } from '../core/export-svg.js';

export function initExportDialog() {
  const dialog = document.querySelector('[data-region="export-dialog"]');
  if (!dialog) return { open() {}, close() {} };

  const closeBtn = dialog.querySelector('[data-action="close-export"]');
  const printBtn = dialog.querySelector('[data-action="export-print"]');
  const svgBtn   = dialog.querySelector('[data-action="export-svg"]');
  const status   = dialog.querySelector('[data-role="export-status"]');

  closeBtn?.addEventListener('click', close);

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  let _bookSettings = null;
  let _entries = [];
  let _currentSvg = null;

  printBtn?.addEventListener('click', async () => {
    setStatus('Rendering pages…');
    try {
      await printBook(_bookSettings, _entries, {});
      setStatus('Print dialog opened.');
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  });

  svgBtn?.addEventListener('click', () => {
    if (!_currentSvg) { setStatus('No SVG to export.'); return; }
    downloadSvg(_currentSvg, 'puzzle.svg');
    setStatus('SVG downloaded.');
  });

  function open(bookSettings, entries, currentSvg) {
    _bookSettings = bookSettings;
    _entries = entries;
    _currentSvg = currentSvg;
    setStatus('');
    dialog.removeAttribute('hidden');
    dialog.setAttribute('aria-modal', 'true');
    closeBtn?.focus();
  }

  function close() {
    dialog.setAttribute('hidden', '');
    dialog.removeAttribute('aria-modal');
  }

  function setStatus(msg) {
    if (status) status.textContent = msg;
  }

  return { open, close };
}
