/**
 * Purpose: define a circular puzzle-grid mask.
 * Inputs/outputs: normalised x and y coordinates -> inside/outside boolean.
 * Dependencies: none.
 */
export default function circle(x, y) {
  return x * x + y * y <= 1;
}
