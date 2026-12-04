/**
 * Purpose: provide deterministic random operations for every puzzle generator.
 * Inputs/outputs: string or number seed -> random, integer, pick and shuffle methods.
 * Dependencies: none.
 */
function hashSeed(value) {
  let hash = 2166136261;

  for (const character of String(value)) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

export function createRng(seed) {
  let state = hashSeed(seed);

  function random() {
    state |= 0;
    state = state + 0x6D2B79F5 | 0;

    let value = Math.imul(
      state ^ state >>> 15,
      1 | state
    );

    value ^= value + Math.imul(
      value ^ value >>> 7,
      61 | value
    );

    return (
      (value ^ value >>> 14) >>> 0
    ) / 4294967296;
  }

  return Object.freeze({
    random,

    int(minimum, maximum) {
      if (!Number.isInteger(minimum) || !Number.isInteger(maximum)) {
        throw new TypeError('RNG integer bounds must be integers.');
      }

      if (maximum < minimum) {
        throw new RangeError('RNG maximum must not be below minimum.');
      }

      return minimum
        + Math.floor(random() * (maximum - minimum + 1));
    },

    pick(items) {
      if (!Array.isArray(items) || items.length === 0) {
        throw new RangeError('RNG cannot pick from an empty array.');
      }

      return items[Math.floor(random() * items.length)];
    },

    shuffle(items) {
      const result = [...items];

      for (let index = result.length - 1; index > 0; index--) {
        const otherIndex = Math.floor(random() * (index + 1));

        [result[index], result[otherIndex]] = [
          result[otherIndex],
          result[index],
        ];
      }

      return result;
    },
  });
}
