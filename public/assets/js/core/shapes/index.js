/**
 * Purpose: expose shared shape predicates through stable shape IDs.
 * Inputs/outputs: shape ID and grid cell coordinates -> inside/outside boolean.
 * Dependencies: core/shapes/masks/*.js.
 */
import rectangle from './masks/rectangle.js';
import circle from './masks/circle.js';
import heart from './masks/heart.js';
import star from './masks/star.js';
import diamond from './masks/diamond.js';
import triangle from './masks/triangle.js';
import hexagon from './masks/hexagon.js';
import cross from './masks/cross.js';

const masks = Object.freeze({
  rectangle,
  circle,
  heart,
  star,
  diamond,
  triangle,
  hexagon,
  cross,
});

export function getShapeMask(id = 'rectangle') {
  return masks[id] || rectangle;
}

export function cellIsInside(
  id,
  row,
  column,
  rows,
  columns
) {
  const x = (
    (column + 0.5) / columns
  ) * 2 - 1;

  const y = (
    (row + 0.5) / rows
  ) * 2 - 1;

  return getShapeMask(id)(x, y);
}

export function shapeIds() {
  return Object.keys(masks);
}
