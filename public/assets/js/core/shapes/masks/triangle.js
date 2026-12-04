/**
 * Purpose: define an upright triangular puzzle-grid mask.
 * Inputs/outputs: normalised x and y coordinates -> inside/outside boolean.
 * Dependencies: none.
 */
export default function triangle(x, y) {
  const halfWidth = (y + 1) / 1.9;

  return y >= -1
    && y <= 0.9
    && Math.abs(x) <= halfWidth;
}
