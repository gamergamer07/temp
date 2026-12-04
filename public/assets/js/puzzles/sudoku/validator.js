/**
 * Purpose: independently validate Sudoku rules, clues and solution uniqueness.
 * Inputs/outputs: Sudoku puzzle data -> validation result with errors.
 * Dependencies: none.
 */
export function validate(puzzleData) {
  const errors = [];

  if (puzzleData?.type !== 'sudoku') {
    errors.push('Puzzle type must be sudoku.');
    return {ok: false, errors};
  }

  const {
    n,
    boxRows,
    boxCols,
    grid,
    solution,
    xDiagonal,
  } = puzzleData;

  if (
    !Number.isInteger(n)
    || ![4, 6, 9, 12].includes(n)
    || boxRows * boxCols !== n
  ) {
    errors.push('Sudoku dimensions are invalid.');
    return {ok: false, errors};
  }

  if (!validMatrix(grid, n) || !validMatrix(solution, n)) {
    errors.push('Sudoku grid dimensions are invalid.');
    return {ok: false, errors};
  }

  const expected = new Set(
    Array.from({length: n}, (_, index) => index)
  );

  for (let row = 0; row < n; row++) {
    if (!sameSet(solution[row], expected)) {
      errors.push(`Solution row ${row + 1} is invalid.`);
    }
  }

  for (let column = 0; column < n; column++) {
    const values = solution.map((row) => row[column]);

    if (!sameSet(values, expected)) {
      errors.push(`Solution column ${column + 1} is invalid.`);
    }
  }

  for (let startRow = 0; startRow < n; startRow += boxRows) {
    for (
      let startColumn = 0;
      startColumn < n;
      startColumn += boxCols
    ) {
      const values = [];

      for (let row = startRow; row < startRow + boxRows; row++) {
        for (
          let column = startColumn;
          column < startColumn + boxCols;
          column++
        ) {
          values.push(solution[row][column]);
        }
      }

      if (!sameSet(values, expected)) {
        errors.push('A solution box is invalid.');
      }
    }
  }

  if (xDiagonal) {
    const main = solution.map((row, index) => row[index]);
    const anti = solution.map(
      (row, index) => row[n - index - 1]
    );

    if (!sameSet(main, expected) || !sameSet(anti, expected)) {
      errors.push('Sudoku X diagonals are invalid.');
    }
  }

  for (let row = 0; row < n; row++) {
    for (let column = 0; column < n; column++) {
      if (
        grid[row][column] !== null
        && grid[row][column] !== solution[row][column]
      ) {
        errors.push('A given clue conflicts with the solution.');
      }
    }
  }

  if (
    errors.length === 0
    && countSolutions(
      grid,
      boxRows,
      boxCols,
      Boolean(xDiagonal),
      2
    ) !== 1
  ) {
    errors.push('Sudoku does not have exactly one solution.');
  }

  return {
    ok: errors.length === 0,
    errors,
  };
}

function validMatrix(matrix, n) {
  return Array.isArray(matrix)
    && matrix.length === n
    && matrix.every(
      (row) => Array.isArray(row) && row.length === n
    );
}

function sameSet(values, expected) {
  const actual = new Set(values);

  return actual.size === expected.size
    && [...expected].every((value) => actual.has(value));
}

function countSolutions(source, boxRows, boxCols, xDiagonal, limit) {
  const grid = source.map((row) => [...row]);
  let count = 0;

  function search() {
    if (count >= limit) {
      return;
    }

    const cell = findBestCell(
      grid,
      boxRows,
      boxCols,
      xDiagonal
    );

    if (!cell) {
      count++;
      return;
    }

    for (const value of cell.candidates) {
      grid[cell.row][cell.column] = value;
      search();
      grid[cell.row][cell.column] = null;

      if (count >= limit) {
        return;
      }
    }
  }

  search();
  return count;
}

function findBestCell(grid, boxRows, boxCols, xDiagonal) {
  const n = grid.length;
  let best = null;

  for (let row = 0; row < n; row++) {
    for (let column = 0; column < n; column++) {
      if (grid[row][column] !== null) {
        continue;
      }

      const candidates = candidatesFor(
        grid,
        row,
        column,
        boxRows,
        boxCols,
        xDiagonal
      );

      if (candidates.length === 0) {
        return {row, column, candidates};
      }

      if (!best || candidates.length < best.candidates.length) {
        best = {row, column, candidates};
      }
    }
  }

  return best;
}

function candidatesFor(
  grid,
  row,
  column,
  boxRows,
  boxCols,
  xDiagonal
) {
  const n = grid.length;
  const used = new Set(grid[row]);

  for (let index = 0; index < n; index++) {
    used.add(grid[index][column]);
  }

  const startRow = Math.floor(row / boxRows) * boxRows;
  const startColumn = Math.floor(column / boxCols) * boxCols;

  for (let r = startRow; r < startRow + boxRows; r++) {
    for (let c = startColumn; c < startColumn + boxCols; c++) {
      used.add(grid[r][c]);
    }
  }

  if (xDiagonal && row === column) {
    for (let index = 0; index < n; index++) {
      used.add(grid[index][index]);
    }
  }

  if (xDiagonal && row + column === n - 1) {
    for (let index = 0; index < n; index++) {
      used.add(grid[index][n - index - 1]);
    }
  }

  return Array.from(
    {length: n},
    (_, value) => value
  ).filter((value) => !used.has(value));
}
