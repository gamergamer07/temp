/**
 * Purpose: define a regular hexagonal puzzle-grid mask.
 * Inputs/outputs: normalised x and y coordinates -> inside/outside boolean.
 * Dependencies: none.
 */
export default function hexagon(x, y) {
  return Math.abs(x) <= 0.9
    && Math.abs(y) <= 0.85
    && Math.abs(x) * 0.58 + Math.abs(y) <= 1.05;
}
