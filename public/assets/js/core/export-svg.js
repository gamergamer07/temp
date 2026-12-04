/**
 * Purpose: download individual puzzle SVGs or a ZIP of an entire book's SVGs.
 * Inputs/outputs: puzzle data and renderer -> SVG file download(s).
 * Dependencies: browser Blob/URL APIs, puzzle renderers.
 */

/**
 * Download a single SVG string as a file.
 * @param {string} svg
 * @param {string} filename
 */
export function downloadSvg(svg, filename = 'puzzle.svg') {
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  triggerDownload(URL.createObjectURL(blob), filename);
}

/**
 * Trigger a browser file download from an object URL.
 */
function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
