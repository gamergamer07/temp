/**
 * Purpose: display puzzle SVGs on a trim-page simulation with zoom.
 * Inputs/outputs: SVG, status and zoom values -> preview DOM updates.
 * Dependencies: browser DOM.
 */
export function initPreviewPane() {
  const page = required('[data-role="preview-page"]');
  const content = required('[data-role="preview-content"]');
  const status = required('[data-role="status"]');

  return {
    render(svg) {
      if (!isSvgString(svg)) {
        throw new Error(
          'The puzzle renderer did not return a valid SVG string.'
        );
      }

      content.innerHTML = svg;
      status.textContent = '';
      status.classList.remove('is-error');
    },

    showStatus(message) {
      status.textContent = message;
      status.classList.remove('is-error');
    },

    showError(message) {
      status.textContent = message;
      status.classList.add('is-error');
      content.replaceChildren();
    },

    setZoom(zoom) {
      const safeZoom = Math.min(
        1.5,
        Math.max(0.35, Number(zoom))
      );

      page.style.setProperty(
        '--preview-zoom',
        String(safeZoom)
      );
    },
  };
}

function isSvgString(value) {
  return typeof value === 'string'
    && value.trimStart().startsWith('<svg');
}

function required(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(
      `Required preview element is missing: ${selector}`
    );
  }

  return element;
}
