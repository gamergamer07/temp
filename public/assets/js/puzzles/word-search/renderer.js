/**
 * Purpose: render Word Search puzzle and solution modes as print-safe SVG.
 * Inputs/outputs: puzzle data and render options -> self-contained SVG string.
 * Dependencies: none.
 */
export function render(puzzleData, options = {}) {
  const mode = options.mode === 'solution' ? 'solution' : 'puzzle';
  const cell = 10;
  const gridWidth = puzzleData.cols * cell;
  const gridHeight = puzzleData.rows * cell;
  const listHeight = 34;
  const width = gridWidth;
  const height = gridHeight + listHeight;
  const fontScale = Number(options.fontScale || 1)
    * (options.largePrint ? 1.12 : 1);
  const wordCells = new Set();

  if (mode === 'solution') {
    for (const placement of puzzleData.solution) {
      for (const position of placement.cells) {
        wordCells.add(`${position.row}:${position.column}`);
      }
    }
  }

  const cells = [];

  for (let row = 0; row < puzzleData.rows; row++) {
    for (let column = 0; column < puzzleData.cols; column++) {
      const value = puzzleData.grid[row][column];

      if (value === '#') {
        continue;
      }

      const x = column * cell;
      const y = row * cell;
      const solved = wordCells.has(`${row}:${column}`);

      cells.push(
        `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" `
        + `fill="${solved ? '#e4e4e4' : '#fff'}" `
        + `stroke="#000" stroke-width="0.35"/>`,
        `<text x="${x + cell / 2}" y="${y + 6.8}" `
        + `text-anchor="middle" font-size="${5.2 * fontScale}" `
        + `font-family="Arial, sans-serif" fill="#000">${escapeXml(value)}</text>`
      );
    }
  }

  const wordList = puzzleData.words
    .map((word, index) => {
      const columns = 3;
      const column = index % columns;
      const row = Math.floor(index / columns);
      const itemWidth = width / columns;

      return `<text x="${column * itemWidth + 2}" `
        + `y="${gridHeight + 9 + row * 7}" `
        + `font-size="${4.3 * fontScale}" `
        + `font-family="Arial, sans-serif" fill="#000">${escapeXml(word)}</text>`;
    })
    .join('');

  const solutionLines = mode === 'solution'
    ? puzzleData.solution.map((placement) => {
      const first = placement.cells[0];
      const last = placement.cells[placement.cells.length - 1];

      return `<line x1="${first.column * cell + cell / 2}" `
        + `y1="${first.row * cell + cell / 2}" `
        + `x2="${last.column * cell + cell / 2}" `
        + `y2="${last.row * cell + cell / 2}" `
        + `stroke="#000" stroke-width="1.2" stroke-linecap="round"/>`;
    }).join('')
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" `
    + `viewBox="0 0 ${width} ${height}" role="img" `
    + `aria-label="Word Search ${mode}">`
    + `<rect width="${width}" height="${height}" fill="#fff"/>`
    + cells.join('')
    + solutionLines
    + wordList
    + `</svg>`;
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
