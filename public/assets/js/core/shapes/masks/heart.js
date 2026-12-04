/**
 * Purpose: define a recognisable heart-shaped puzzle-grid mask.
 * Inputs/outputs: normalised x and y coordinates -> inside/outside boolean.
 * Dependencies: none.
 */
export default function heart(x, y) {
  const shiftedY = y + 0.1;
  const expression = x * x + shiftedY * shiftedY - 0.65;

  return expression ** 3
    - x * x * shiftedY ** 3
    <= 0;
}
