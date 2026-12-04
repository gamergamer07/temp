/**
 * Purpose: generate deterministic shaped word-search grids.
 * Inputs/outputs: resolved settings and seeded RNG -> serialisable puzzle data.
 * Dependencies: core/shapes/index.js.
 */
import {cellIsInside} from '../../core/shapes/index.js';

export function generate(settings, rng) {
  const size = clampInteger(settings.gridSize, 8, 24);
  const shape = String(settings.shape || 'rectangle');
  const grid = createGrid(size, shape);
  const words = selectWords(settings, size, rng);
  const directions = buildDirections(settings);
  const placements = [];
  const omitted = [];

  for (const word of words.sort((a, b) => b.length - a.length)) {
    const placement = placeWord(
      grid,
      word,
      directions,
      Boolean(settings.allowOverlap),
      rng
    );

    if (placement) {
      placements.push(placement);
    } else {
      omitted.push(word);
    }
  }

  if (placements.length < Math.min(4, words.length)) {
    throw new Error(
      'Too few words fit this shape. Increase the grid size or reduce the word count.'
    );
  }

  const hiddenCells = fillHiddenMessage(
    grid,
    normaliseLetters(settings.hiddenMessage || '')
  );

  fillRemainingCells(
    grid,
    normaliseLetters(settings.fillerAlphabet || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')
      || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    rng
  );

  return {
    type: 'word-search',
    rows: size,
    cols: size,
    shape,
    grid,
    words: placements.map((placement) => placement.word),
    solution: placements,
    hiddenMessage: normaliseLetters(settings.hiddenMessage || ''),
    hiddenCells,
    warnings: omitted.length > 0
      ? [`Could not place: ${omitted.join(', ')}`]
      : [],
  };
}

function createGrid(size, shape) {
  return Array.from({length: size}, (_, row) =>
    Array.from({length: size}, (_, column) =>
      cellIsInside(shape, row, column, size, size)
        ? null
        : '#'
    )
  );
}

function selectWords(settings, size, rng) {
  const source = Array.isArray(settings.resolvedWords)
    ? settings.resolvedWords
    : [];

  const limit = clampInteger(settings.wordCount, 4, 30);

  const unique = [...new Set(
    source
      .map(normaliseLetters)
      .filter((word) => word.length >= 3 && word.length <= size)
  )];

  if (unique.length < 4) {
    throw new Error('The selected word list has too few usable words.');
  }

  return rng.shuffle(unique).slice(0, limit);
}

function buildDirections(settings) {
  const count = Number(settings.directionCount || 4);

  if (count >= 8) {
    return [
      [0, 1], [0, -1], [1, 0], [-1, 0],
      [1, 1], [1, -1], [-1, 1], [-1, -1],
    ];
  }

  const forward = count >= 4
    ? [[0, 1], [1, 0], [1, 1], [1, -1]]
    : [[0, 1], [1, 0]];

  if (!settings.backwards) {
    return forward;
  }

  return [
    ...forward,
    ...forward.map(([rowStep, columnStep]) => [
      -rowStep,
      -columnStep,
    ]),
  ];
}

function placeWord(grid, word, directions, allowOverlap, rng) {
  const candidates = [];

  for (let row = 0; row < grid.length; row++) {
    for (let column = 0; column < grid[row].length; column++) {
      for (const [rowStep, columnStep] of directions) {
        if (canPlace(
          grid,
          word,
          row,
          column,
          rowStep,
          columnStep,
          allowOverlap
        )) {
          candidates.push({
            row,
            column,
            rowStep,
            columnStep,
          });
        }
      }
    }
  }

  if (candidates.length === 0) {
    return null;
  }

  const selected = rng.pick(candidates);
  const cells = [];

  for (let index = 0; index < word.length; index++) {
    const row = selected.row + selected.rowStep * index;
    const column = selected.column + selected.columnStep * index;

    grid[row][column] = word[index];
    cells.push({row, column});
  }

  return {
    word,
    ...selected,
    cells,
  };
}

function canPlace(
  grid,
  word,
  row,
  column,
  rowStep,
  columnStep,
  allowOverlap
) {
  let overlapCount = 0;

  for (let index = 0; index < word.length; index++) {
    const targetRow = row + rowStep * index;
    const targetColumn = column + columnStep * index;
    const value = grid[targetRow]?.[targetColumn];

    if (value === undefined || value === '#') {
      return false;
    }

    if (value !== null && value !== word[index]) {
      return false;
    }

    if (value === word[index]) {
      overlapCount++;
    }
  }

  return allowOverlap || overlapCount === 0;
}

function fillHiddenMessage(grid, message) {
  const cells = [];
  let messageIndex = 0;

  for (let row = 0; row < grid.length && messageIndex < message.length; row++) {
    for (
      let column = 0;
      column < grid[row].length && messageIndex < message.length;
      column++
    ) {
      if (grid[row][column] === null) {
        grid[row][column] = message[messageIndex++];
        cells.push({row, column});
      }
    }
  }

  return cells;
}

function fillRemainingCells(grid, alphabet, rng) {
  for (let row = 0; row < grid.length; row++) {
    for (let column = 0; column < grid[row].length; column++) {
      if (grid[row][column] === null) {
        grid[row][column] = alphabet[
          rng.int(0, alphabet.length - 1)
        ];
      }
    }
  }
}

function normaliseLetters(value) {
  return String(value)
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
}

function clampInteger(value, minimum, maximum) {
  return Math.min(
    maximum,
    Math.max(minimum, Math.round(Number(value)))
  );
}
