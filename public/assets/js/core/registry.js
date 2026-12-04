/**
 * Purpose: list installed puzzle plugins without importing implementations.
 * Inputs/outputs: puzzle ID -> immutable registry entry.
 * Dependencies: puzzle plugin directories.
 */
export const puzzleRegistry = Object.freeze([
  Object.freeze({
    id: 'word-search',
    name: 'Word Search',
    category: 'Words',
    tier: 1,
    cost: 1,
    directory: 'word-search',
  }),
  Object.freeze({
    id: 'sudoku',
    name: 'Sudoku',
    category: 'Logic',
    tier: 1,
    cost: 2,
    directory: 'sudoku',
  }),
]);

export function getPuzzle(id) {
  return puzzleRegistry.find(
    (puzzle) => puzzle.id === id
  ) || null;
}
