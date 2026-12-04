/**
 * Purpose: open the browser Print dialog pre-configured for KDP page sizes.
 * Inputs/outputs: rendered HTML page list + layout -> browser print/Save-as-PDF.
 * Dependencies: browser print APIs, core/book-builder.js, puzzle renderers.
 */
import { buildBook } from './book-builder.js';
import { generateInWorker } from './worker-host.js';
import { resolveContent } from './content-resolver.js';
import { getPuzzle } from './registry.js';

/**
 * Render the entire book to a print window and trigger Save-as-PDF.
 * @param {import('./book-builder.js').BookSettings} bookSettings
 * @param {import('./book-builder.js').BookEntry[]} entries
 * @param {object} [opts]
 */
export async function printBook(bookSettings, entries, opts = {}) {
  const { pages, layout } = buildBook(bookSettings, entries);

  const css = buildPrintCss(layout);
  const sections = [];

  for (const page of pages) {
    sections.push(await renderPage(page, layout, bookSettings, opts));
  }

  const html = `<!doctype html><html><head><meta charset="utf-8">
<title>${escHtml(bookSettings.title || 'PuzzleForge Book')}</title>
<style>${css}</style></head><body>${sections.join('')}</body></html>`;

  const win = window.open('', '_blank');
  if (!win) {
    throw new Error(
      'Could not open a print window. Allow pop-ups for this page.'
    );
  }
  win.document.write(html);
  win.document.close();
  win.focus();
  win.print();
}

/**
 * Build a @page CSS rule at the exact KDP trim size.
 */
function buildPrintCss(layout) {
  const w = layout.width + 'in';
  const h = layout.height + 'in';
  const m = layout.margins;
  return `
@page {
  size: ${w} ${h};
  margin: ${m.top}in ${m.right}in ${m.bottom}in ${m.left}in;
}
* { box-sizing: border-box; }
body { margin: 0; padding: 0; background: #fff; color: #000; font-family: Arial, sans-serif; }
.pf-page { width: 100%; page-break-after: always; }
.pf-page:last-child { page-break-after: auto; }
.pf-page svg { display: block; width: 100%; height: auto; }
.pf-header, .pf-footer { font-size: 9pt; color: #000; }
.pf-header { text-align: center; margin-bottom: 4pt; }
.pf-footer { display: flex; justify-content: space-between; margin-top: 4pt; }
.pf-puzzle-num { font-weight: bold; margin-bottom: 4pt; font-size: 9pt; }
.pf-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8pt; }
.pf-grid-4 { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 6pt; }
.pf-grid-6 { display: grid; grid-template-columns: 1fr 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 4pt; }
.pf-answer-label { font-size: 7pt; font-weight: bold; margin-bottom: 2pt; }
h1.pf-title { font-size: 28pt; text-align: center; margin-top: 2in; }
p.pf-title-sub { text-align: center; font-size: 14pt; }
p.pf-copyright { font-size: 9pt; }
p.pf-how-to { font-size: 10pt; }
`;
}

async function renderPage(page, layout, book, opts) {
  const header = book.header
    ? `<div class="pf-header">${escHtml(book.header)}</div>`
    : '';
  const footerLeft = book.footer
    ? escHtml(book.footer)
    : '';
  const footerRight = book.pageNumbers
    ? String(page.pageNumber)
    : '';
  const footer = (footerLeft || footerRight)
    ? `<div class="pf-footer"><span>${footerLeft}</span><span>${footerRight}</span></div>`
    : '';

  let body = '';

  switch (page.kind) {
    case 'title':
      body = `<h1 class="pf-title">${escHtml(book.title || 'Puzzle Book')}</h1>
<p class="pf-title-sub">${escHtml(book.subtitle || '')}</p>`;
      break;
    case 'copyright':
      body = `<p class="pf-copyright">${escHtml(book.copyrightText || 'Copyright © ' + new Date().getFullYear())}</p>`;
      break;
    case 'how-to-play':
      body = `<p class="pf-how-to">${escHtml(book.howToPlayText || 'Solve each puzzle and have fun!')}</p>`;
      break;
    case 'puzzle':
      body = await renderPuzzleGroup(
        page.entries,
        page.entryIndex,
        book.puzzlesPerPage,
        book.puzzleNumbering,
        'puzzle',
        opts
      );
      break;
    case 'answer':
      body = await renderPuzzleGroup(
        page.entries,
        page.entryIndex,
        book.answersPerPage,
        true,
        'solution',
        opts
      );
      break;
  }

  return `<div class="pf-page">${header}${body}${footer}</div>`;
}

async function renderPuzzleGroup(
  entries,
  startIndex,
  perPage,
  showNumbers,
  mode,
  opts
) {
  const ppp = Number(perPage) || 1;
  const gridClass = ppp === 2
    ? 'pf-grid-2'
    : ppp === 4
      ? 'pf-grid-4'
      : ppp === 6
        ? 'pf-grid-6'
        : '';

  const cells = [];
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const svg = await generateAndRenderEntry(entry, mode, opts);
    const numLabel = showNumbers
      ? `<div class="pf-puzzle-num">#${startIndex + i + 1}${entry.title ? ' – ' + entry.title : ''}</div>`
      : '';
    cells.push(`<div>${numLabel}${svg}</div>`);
  }

  return gridClass
    ? `<div class="${gridClass}">${cells.join('')}</div>`
    : cells.join('');
}

async function generateAndRenderEntry(entry, mode, opts) {
  const puzzle = getPuzzle(entry.puzzleId);
  if (!puzzle) {
    return `<p>Unknown puzzle: ${escHtml(entry.puzzleId)}</p>`;
  }
  try {
    const resolved = await resolveContent(
      opts.metaCache?.[entry.puzzleId] || { settings: [] },
      entry.settings
    );
    const data = await generateInWorker(
      puzzle.directory,
      resolved,
      entry.seed
    );
    const rendererMod = await import(
      `../puzzles/${puzzle.directory}/renderer.js`
    );
    return rendererMod.render(data, {
      mode,
      fontScale: Number(entry.settings.fontScale || 1),
      theme: 'print',
      largePrint: Boolean(entry.settings.largePrint),
    });
  } catch (err) {
    return `<p>Error: ${escHtml(err.message)}</p>`;
  }
}

function escHtml(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
