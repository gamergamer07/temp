/**
 * Purpose: define a diamond-shaped puzzle-grid mask.
 * Inputs/outputs: normalised x and y coordinates -> inside/outside boolean.
 * Dependencies: none.
 */
export default function diamond(x, y) {
  return Math.abs(x) + Math.abs(y) <= 1;
}
