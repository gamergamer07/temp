/**
 * Purpose: test Sudoku determinism and uniqueness across difficulties and seeds.
 * Inputs/outputs: generated puzzles -> assertions or thrown errors.
 * Dependencies: Sudoku generator/validator and core/rng.js.
 */
import {createRng} from '../../public/assets/js/core/rng.js';
import {generate} from '../../public/assets/js/puzzles/sudoku/generator.js';
import {validate} from '../../public/assets/js/puzzles/sudoku/validator.js';

export const name = 'Sudoku: four difficulties × 20 seeds';

export async function run() {
  const difficulties = {
    easy: 0.68,
    medium: 0.56,
    hard: 0.48,
    expert: 0.42,
  };

  for (const [difficulty, givensRatio] of Object.entries(difficulties)) {
    for (let seed = 1; seed <= 20; seed++) {
      const settings = {
        size: '9',
        givensRatio,
        givensCount: 0,
        symmetry: true,
        xDiagonal: false,
        symbolStyle: 'digits',
        customSymbols: '',
      };

      const first = generate(
        settings,
        createRng(`${difficulty}-${seed}`)
      );

      const second = generate(
        settings,
        createRng(`${difficulty}-${seed}`)
      );

      assert(
        JSON.stringify(first) === JSON.stringify(second),
        `${difficulty} seed ${seed} is not deterministic.`
      );

      const result = validate(first);

      assert(
        result.ok,
        `${difficulty} seed ${seed}: ${result.errors.join(' ')}`
      );
    }
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}
