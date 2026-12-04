/**
 * Purpose: define a five-point star puzzle-grid mask.
 * Inputs/outputs: normalised x and y coordinates -> inside/outside boolean.
 * Dependencies: none.
 */
export default function star(x, y) {
  const radius = Math.hypot(x, y);
  const angle = Math.atan2(y, x) + Math.PI / 2;
  const wave = Math.cos(5 * angle);
  const boundary = 0.57 + 0.25 * wave;

  return radius <= Math.max(0.38, boundary);
}
