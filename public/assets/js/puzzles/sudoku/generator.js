/**
 * Purpose: generate deterministic, uniquely solvable Sudoku puzzles.
 * Inputs/outputs: settings and seeded RNG -> puzzle grid with complete solution.
 * Dependencies: none.
 */
export function generate(settings, rng) {
  const n = Number(settings.size || 9);
  const [boxRows, boxCols] = boxDimensions(n);

  if (!boxRows) {
    throw new Error('Sudoku size must be 4, 6, 9 or 12.');
  }

  const xDiagonal = Boolean(settings.xDiagonal);
  const solution = createSolution(
    n,
    boxRows,
    boxCols,
    xDiagonal,
    rng
  );

  const targetGivens = calculateTargetGivens(settings, n);
  const grid = solution.map((row) => [...row]);

  removeClues(
    grid,
    solution,
    {
      n,
      boxRows,
      boxCols,
      xDiagonal,
      symmetry: Boolean(settings.symmetry),
      targetGivens,
    },
    rng
  );

  const givens = grid.flat().filter(
    (value) => value !== null
  ).length;

  return {
    type: 'sudoku',
    n,
    boxRows,
    boxCols,
    xDiagonal,
    grid,
    solution,
    symbols: buildSymbols(settings, n),
    givens,
    warnings: givens > targetGivens
      ? [`Uniqueness required ${givens} clues instead of ${targetGivens}.`]
      : [],
  };
}

function boxDimensions(n) {
  return {
    4: [2, 2],
    6: [2, 3],
    9: [3, 3],
    12: [3, 4],
  }[n] || [0, 0];
}

function createSolution(n, boxRows, boxCols, xDiagonal, rng) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const rows = shuffledUnits(n, boxRows, rng);
    const columns = shuffledUnits(n, boxCols, rng);
    const symbols = rng.shuffle(
      Array.from({length: n}, (_, index) => index)
    );

    const grid = rows.map((row) =>
      columns.map((column) =>
        symbols[
          (row * boxCols + Math.floor(row / boxRows) + column) % n
        ]
      )
    );

    if (!xDiagonal || diagonalsAreUnique(grid)) {
      return grid;
    }
  }

  const grid = Array.from(
    {length: n},
    () => Array(n).fill(null)
  );

  if (!fillGrid(grid, boxRows, boxCols, xDiagonal, rng)) {
    throw new Error('Could not construct a complete Sudoku solution.');
  }

  return grid;
}

function shuffledUnits(n, unitSize, rng) {
  const unitCount = n / unitSize;
  const units = rng.shuffle(
    Array.from({length: unitCount}, (_, index) => index)
  );

  return units.flatMap((unit) =>
    rng.shuffle(
      Array.from(
        {length: unitSize},
        (_, offset) => unit * unitSize + offset
      )
    )
  );
}

function diagonalsAreUnique(grid) {
  const n = grid.length;
  const main = new Set();
  const anti = new Set();

  for (let index = 0; index < n; index++) {
    main.add(grid[index][index]);
    anti.add(grid[index][n - index - 1]);
  }

  return main.size === n && anti.size === n;
}

function fillGrid(grid, boxRows, boxCols, xDiagonal, rng) {
  const cell = findBestEmptyCell(
    grid,
    boxRows,
    boxCols,
    xDiagonal
  );

  if (!cell) {
    return true;
  }

  for (const value of rng.shuffle(cell.candidates)) {
    grid[cell.row][cell.column] = value;

    if (fillGrid(grid, boxRows, boxCols, xDiagonal, rng)) {
      return true;
    }
  }

  grid[cell.row][cell.column] = null;
  return false;
}

function removeClues(grid, solution, options, rng) {
  const cells = rng.shuffle(
    Array.from(
      {length: options.n * options.n},
      (_, index) => index
    )
  );

  let givens = options.n * options.n;

  for (const index of cells) {
    if (givens <= options.targetGivens) {
      break;
    }

    const row = Math.floor(index / options.n);
    const column = index % options.n;

    if (grid[row][column] === null) {
      continue;
    }

    const targets = [{row, column}];

    if (options.symmetry) {
      const mirror = {
        row: options.n - row - 1,
        column: options.n - column - 1,
      };

      if (mirror.row !== row || mirror.column !== column) {
        targets.push(mirror);
      }
    }

    const originals = targets.map(
      (target) => grid[target.row][target.column]
    );

    for (const target of targets) {
      grid[target.row][target.column] = null;
    }

    if (
      givens - targets.length < options.targetGivens
      || countSolutions(
        grid,
        options.boxRows,
        options.boxCols,
        options.xDiagonal,
        2
      ) !== 1
    ) {
      targets.forEach((target, targetIndex) => {
        grid[target.row][target.column] = originals[targetIndex];
      });
    } else {
      givens -= targets.length;
    }
  }

  if (!solution.every((row, rowIndex) =>
    row.every((value, columnIndex) =>
      grid[rowIndex][columnIndex] === null
      || grid[rowIndex][columnIndex] === value
    )
  )) {
    throw new Error('Sudoku clue removal corrupted the solution.');
  }
}

function countSolutions(
  source,
  boxRows,
  boxCols,
  xDiagonal,
  limit
) {
  const grid = source.map((row) => [...row]);
  let count = 0;

  function search() {
    if (count >= limit) {
      return;
    }

    const cell = findBestEmptyCell(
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

function findBestEmptyCell(grid, boxRows, boxCols, xDiagonal) {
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

      if (candidates.length === 1) {
        return best;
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

function calculateTargetGivens(settings, n) {
  const exact = Math.round(Number(settings.givensCount || 0));

  if (exact > 0) {
    return Math.min(n * n, Math.max(n, exact));
  }

  const ratio = Math.min(
    0.8,
    Math.max(0.35, Number(settings.givensRatio || 0.55))
  );

  return Math.round(n * n * ratio);
}

function buildSymbols(settings, n) {
  const style = String(settings.symbolStyle || 'digits');

  if (style === 'letters') {
    return Array.from(
      {length: n},
      (_, index) => String.fromCharCode(65 + index)
    );
  }

  if (style === 'custom') {
    const symbols = [...String(settings.customSymbols || '')
      .replace(/\s/g, '')];

    if (
      symbols.length < n
      || new Set(symbols.slice(0, n)).size !== n
    ) {
      throw new Error(
        `Custom symbols must contain at least ${n} distinct characters.`
      );
    }

    return symbols.slice(0, n);
  }

  return Array.from(
    {length: n},
    (_, index) => index < 9
      ? String(index + 1)
      : String.fromCharCode(65 + index - 9)
  );
}
