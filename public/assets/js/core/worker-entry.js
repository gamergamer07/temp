/**
 * Purpose: execute registered puzzle generators inside a module worker.
 * Inputs/outputs: generation request messages -> puzzle or error messages.
 * Dependencies: rng.js and puzzle generator modules.
 */
import {createRng} from './rng.js';

self.onmessage = async ({data}) => {
  const {
    id,
    directory,
    settings,
    seed,
  } = data;

  try {
    if (!/^[a-z0-9-]+$/.test(directory)) {
      throw new Error('Invalid puzzle plugin directory.');
    }

    const generatorModule = await import(
      `../puzzles/${directory}/generator.js`
    );

    const puzzle = generatorModule.generate(
      settings,
      createRng(seed)
    );

    self.postMessage({
      id,
      ok: true,
      puzzle,
    });
  } catch (error) {
    self.postMessage({
      id,
      ok: false,
      error: error instanceof Error
        ? error.message
        : String(error),
    });
  }
};
