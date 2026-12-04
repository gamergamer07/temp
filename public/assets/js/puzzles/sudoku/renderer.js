/**
 * Purpose: render Sudoku puzzle and solution modes as print-safe SVG.
 * Inputs/outputs: Sudoku data and render options -> self-contained SVG string.
 * Dependencies: none.
 */
export function render(puzzleData, options = {}) {
  const mode = options.mode === 'solution' ? 'solution' : 'puzzle';
  const n = puzzleData.n;
  const cell = 10;
  const size = n * cell;
  const fontScale = (options.largePrint ? 1.12 : 1)
    * Number(options.fontScale || 1);
  const values = mode === 'solution'
    ? puzzleData.solution
    : puzzleData.grid;
  const elements = [
    `<rect width="${size}" height="${size}" fill="#fff"/>`,
  ];

  if (puzzleData.xDiagonal) {
    elements.push(
      `<line x1="0" y1="0" x2="${size}" y2="${size}" `
      + `stroke="#777" stroke-width="0.35" stroke-dasharray="2 2"/>`,
      `<line x1="${size}" y1="0" x2="0" y2="${size}" `
      + `stroke="#777" stroke-width="0.35" stroke-dasharray="2 2"/>`
    );
  }

  for (let index = 0; index <= n; index++) {
    const position = index * cell;
    const verticalMajor = index % puzzleData.boxCols === 0;
    const horizontalMajor = index % puzzleData.boxRows === 0;

    elements.push(
      `<line x1="${position}" y1="0" x2="${position}" y2="${size}" `
      + `stroke="#000" stroke-width="${verticalMajor ? 1 : 0.3}"/>`,
      `<line x1="0" y1="${position}" x2="${size}" y2="${position}" `
      + `stroke="#000" stroke-width="${horizontalMajor ? 1 : 0.3}"/>`
    );
  }

  for (let row = 0; row < n; row++) {
    for (let column = 0; column < n; column++) {
      const value = values[row][column];

      if (value === null) {
        continue;
      }

      const wasGiven = puzzleData.grid[row][column] !== null;
      const symbol = puzzleData.symbols[value];

      elements.push(
        `<text x="${column * cell + cell / 2}" `
        + `y="${row * cell + 6.9}" text-anchor="middle" `
        + `font-family="Arial, sans-serif" `
        + `font-size="${5.8 * fontScale}" `
        + `font-weight="${wasGiven ? 700 : 400}" fill="#000">`
        + `${escapeXml(symbol)}</text>`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" `
    + `viewBox="0 0 ${size} ${size}" role="img" `
    + `aria-label="Sudoku ${mode}">`
    + elements.join('')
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
