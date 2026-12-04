/**
 * Purpose: assemble ordered book pages from puzzle entries and book settings.
 * Inputs/outputs: book settings + puzzle entries -> ordered page descriptors.
 * Dependencies: core/page-layout.js.
 */
import { calculatePageLayout } from './page-layout.js';

/**
 * @typedef {{
 *   trimId: string,
 *   trimData: object,
 *   pageCount: number,
 *   topMargin: number,
 *   bottomMargin: number,
 *   insideMargin: number,
 *   outsideMargin: number,
 *   puzzlesPerPage: 1|2|4|6,
 *   puzzleNumbering: boolean,
 *   header: string,
 *   footer: string,
 *   pageNumbers: boolean,
 *   titlePage: boolean,
 *   copyrightPage: boolean,
 *   howToPlayPage: boolean,
 *   answersPerPage: 2|4|6,
 *   difficultyRamp: boolean,
 * }} BookSettings
 *
 * @typedef {{
 *   id: string,
 *   puzzleId: string,
 *   seed: string,
 *   settings: object,
 *   difficulty: string,
 *   title: string,
 * }} BookEntry
 *
 * @typedef {{
 *   kind: 'title'|'copyright'|'how-to-play'|'puzzle'|'answer',
 *   pageNumber: number,
 *   entries?: BookEntry[],
 *   entryIndex?: number,
 *   isAnswer?: boolean,
 * }} BookPage
 */

/**
 * Build an ordered array of page descriptors for the full book.
 * @param {BookSettings} book
 * @param {BookEntry[]} entries
 * @returns {{ pages: BookPage[], layout: object, warnings: string[] }}
 */
export function buildBook(book, entries) {
  const layout = calculatePageLayout(book.trimData, {
    pageCount: book.pageCount,
    topMargin: book.topMargin,
    bottomMargin: book.bottomMargin,
    insideMargin: book.insideMargin,
    outsideMargin: book.outsideMargin,
  });

  /** @type {BookPage[]} */
  const pages = [];
  let pageNum = 1;

  if (book.titlePage) {
    pages.push({ kind: 'title', pageNumber: pageNum++ });
  }
  if (book.copyrightPage) {
    pages.push({ kind: 'copyright', pageNumber: pageNum++ });
  }
  if (book.howToPlayPage) {
    pages.push({ kind: 'how-to-play', pageNumber: pageNum++ });
  }

  const ppp = Number(book.puzzlesPerPage) || 1;
  const orderedEntries = book.difficultyRamp
    ? rampSort(entries)
    : [...entries];

  for (let i = 0; i < orderedEntries.length; i += ppp) {
    pages.push({
      kind: 'puzzle',
      pageNumber: pageNum++,
      entries: orderedEntries.slice(i, i + ppp),
      entryIndex: i,
    });
  }

  const app = Number(book.answersPerPage) || 4;
  for (let i = 0; i < orderedEntries.length; i += app) {
    pages.push({
      kind: 'answer',
      pageNumber: pageNum++,
      entries: orderedEntries.slice(i, i + app),
      entryIndex: i,
      isAnswer: true,
    });
  }

  layout.pageCount = pages.length;
  const warnings = [...(layout.warnings || [])];
  if (pages.length % 2 !== 0) {
    warnings.push('Total page count is odd; add a blank page before submitting to KDP.');
  }

  return { pages, layout, warnings };
}

/**
 * Sort entries from easiest difficulty to hardest.
 * @param {BookEntry[]} entries
 * @returns {BookEntry[]}
 */
function rampSort(entries) {
  const rank = { easy: 0, medium: 1, hard: 2, expert: 3, custom: 4 };
  return [...entries].sort(
    (a, b) => (rank[a.difficulty] ?? 4) - (rank[b.difficulty] ?? 4)
  );
}

/**
 * Generate N entries in sequence, each with an auto-incremented seed.
 * @param {object} opts
 * @returns {BookEntry[]}
 */
export function batchGenerate({
  puzzleId,
  settings,
  difficulty,
  count,
  seedBase,
  startIndex = 0,
}) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${puzzleId}-${startIndex + i}`,
    puzzleId,
    seed: `${seedBase}-${startIndex + i}`,
    settings: structuredClone(settings),
    difficulty,
    title: '',
  }));
}
