/**
 * Purpose: define a thick cross-shaped puzzle-grid mask.
 * Inputs/outputs: normalised x and y coordinates -> inside/outside boolean.
 * Dependencies: none.
 */
export default function cross(x, y) {
  return Math.abs(x) <= 0.34
    || Math.abs(y) <= 0.34;
}
