/**
 * Purpose: calculate true-size trim geometry and conservative safe areas.
 * Inputs/outputs: trim definition, page count and margins -> page geometry.
 * Dependencies: trim-sizes.json data supplied by the caller.
 */
export function calculatePageLayout(trim, options = {}) {
  const pageCount = Math.max(
    1,
    Math.round(Number(options.pageCount || 1))
  );

  const top = positiveNumber(
    options.topMargin,
    trim.defaultMargins.top
  );

  const bottom = positiveNumber(
    options.bottomMargin,
    trim.defaultMargins.bottom
  );

  const outside = positiveNumber(
    options.outsideMargin,
    trim.defaultMargins.outside
  );

  const baseInside = positiveNumber(
    options.insideMargin,
    trim.defaultMargins.inside
  );

  const gutter = calculateStarterGutter(pageCount);
  const inside = baseInside + gutter;
  const width = Number(trim.width);
  const height = Number(trim.height);

  return {
    trimId: trim.id,
    width,
    height,
    pageCount,
    margins: {
      top,
      right: outside,
      bottom,
      left: inside,
      baseInside,
      gutter,
    },
    contentWidth: width - inside - outside,
    contentHeight: height - top - bottom,
    warnings: buildWarnings(pageCount),
  };
}

function calculateStarterGutter(pageCount) {
  if (pageCount > 500) {
    return 0.25;
  }

  if (pageCount > 300) {
    return 0.125;
  }

  return 0;
}

function buildWarnings(pageCount) {
  const warnings = [];

  if (pageCount % 2 !== 0) {
    warnings.push('Interior page count is odd.');
  }

  if (pageCount < 24) {
    warnings.push(
      'Verify the current KDP minimum page count.'
    );
  }

  return warnings;
}

function positiveNumber(value, fallback) {
  const number = Number(value ?? fallback);

  return Number.isFinite(number) && number >= 0
    ? number
    : Number(fallback);
}
