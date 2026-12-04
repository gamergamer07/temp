/**
 * Purpose: execute dependency-free browser tests and display results.
 * Inputs/outputs: per-puzzle test modules -> pass/fail report.
 * Dependencies: tests/puzzles/*.test.js.
 */
const testModules = [
  './puzzles/word-search.test.js',
  './puzzles/sudoku.test.js',
];

const summary = document.querySelector('#summary');
const results = document.querySelector('#results');
const lines = [];
let passed = 0;
let failed = 0;

for (const path of testModules) {
  try {
    const module = await import(path);
    const started = performance.now();

    await module.run();

    const elapsed = Math.round(performance.now() - started);
    passed++;
    lines.push(`PASS ${module.name} (${elapsed} ms)`);
  } catch (error) {
    failed++;
    lines.push(
      `FAIL ${path}\n${error instanceof Error ? error.stack : String(error)}`
    );
  }
}

summary.textContent = `${passed} passed, ${failed} failed`;
summary.className = failed === 0 ? 'pass' : 'fail';
results.textContent = lines.join('\n\n');
