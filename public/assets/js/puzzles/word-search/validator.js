/**
 * Purpose: independently verify Word Search structure and placed solutions.
 * Inputs/outputs: puzzle data -> validation result with user-showable errors.
 * Dependencies: none.
 */
export function validate(puzzleData) {
  const errors = [];

  if (puzzleData?.type !== 'word-search') {
    errors.push('Puzzle type must be word-search.');
  }

  if (
    !Number.isInteger(puzzleData?.rows)
    || !Number.isInteger(puzzleData?.cols)
    || puzzleData.rows < 1
    || puzzleData.cols < 1
  ) {
    errors.push('Grid dimensions are invalid.');
    return {ok: false, errors};
  }

  if (
    !Array.isArray(puzzleData.grid)
    || puzzleData.grid.length !== puzzleData.rows
    || puzzleData.grid.some(
      (row) => !Array.isArray(row) || row.length !== puzzleData.cols
    )
  ) {
    errors.push('Grid dimensions do not match the grid data.');
    return {ok: false, errors};
  }

  if (!Array.isArray(puzzleData.solution)) {
    errors.push('Word placements are missing.');
    return {ok: false, errors};
  }

  for (const placement of puzzleData.solution) {
    if (
      typeof placement.word !== 'string'
      || !Array.isArray(placement.cells)
      || placement.cells.length !== placement.word.length
    ) {
      errors.push('A word placement is malformed.');
      continue;
    }

    const letters = placement.cells.map(({row, column}) =>
      puzzleData.grid[row]?.[column]
    ).join('');

    if (letters !== placement.word) {
      errors.push(`Placement for ${placement.word} does not match the grid.`);
    }
  }

  if (puzzleData.solution.length < 4) {
    errors.push('A printable Word Search needs at least four placed words.');
  }

  return {
    ok: errors.length === 0,
    errors,
  };
}
