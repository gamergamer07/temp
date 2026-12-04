/**
 * Purpose: register keyboard shortcuts for common editor actions.
 * Inputs/outputs: keydown events -> semantic action callbacks.
 * Dependencies: browser DOM.
 */
export function bindShortcuts(actions) {
  document.addEventListener('keydown', (event) => {
    if (isEditableTarget(event.target)) {
      return;
    }

    const key = event.key.toLowerCase();

    if (key === 'r') {
      event.preventDefault();
      actions.regenerate?.();
      return;
    }

    if (key === 's') {
      event.preventDefault();
      actions.toggleSolution?.();
      return;
    }

    if (key === '+' || key === '=') {
      event.preventDefault();
      actions.zoomIn?.();
      return;
    }

    if (key === '-') {
      event.preventDefault();
      actions.zoomOut?.();
    }
  });
}

function isEditableTarget(target) {
  return target instanceof HTMLInputElement
    || target instanceof HTMLTextAreaElement
    || target instanceof HTMLSelectElement
    || target?.isContentEditable === true;
}
