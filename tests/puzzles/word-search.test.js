/**
 * Purpose: test Word Search determinism and validation across difficulties and seeds.
 * Inputs/outputs: generated puzzles -> assertions or thrown errors.
 * Dependencies: Word Search generator/validator and core/rng.js.
 */
import {createRng} from '../../public/assets/js/core/rng.js';
import {generate} from '../../public/assets/js/puzzles/word-search/generator.js';
import {validate} from '../../public/assets/js/puzzles/word-search/validator.js';

export const name = 'Word Search: four difficulties × 20 seeds';

export async function run() {
  const difficulties = {
    easy: {
      gridSize: 10,
      wordCount: 7,
      directionCount: '2',
      backwards: false,
    },
    medium: {
      gridSize: 14,
      wordCount: 12,
      directionCount: '4',
      backwards: true,
    },
    hard: {
      gridSize: 18,
      wordCount: 18,
      directionCount: '8',
      backwards: true,
    },
    expert: {
      gridSize: 22,
      wordCount: 24,
      directionCount: '8',
      backwards: true,
    },
  };

  const words = [
    'ALPACA', 'BADGER', 'BEAVER', 'BISON', 'CAMEL', 'COBRA',
    'COUGAR', 'DOLPHIN', 'EAGLE', 'FALCON', 'FERRET', 'GECKO',
    'GIRAFFE', 'HERON', 'IGUANA', 'JAGUAR', 'KOALA', 'LEMUR',
    'LEOPARD', 'MANTIS', 'MARMOT', 'MONKEY', 'OTTER', 'PANDA',
    'PARROT', 'PENGUIN', 'PUFFIN', 'RABBIT', 'RAVEN', 'SALMON',
  ];

  const common = {
    shape: 'rectangle',
    allowOverlap: true,
    resolvedWords: words,
    hiddenMessage: '',
    fillerAlphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  };

  for (const [difficulty, overrides] of Object.entries(difficulties)) {
    for (let seed = 1; seed <= 20; seed++) {
      const settings = {
        ...common,
        ...overrides,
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
