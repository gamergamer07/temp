/**
 * Purpose: translate toolbar controls into semantic application callbacks.
 * Inputs/outputs: button and select events -> puzzle editor actions.
 * Dependencies: browser DOM.
 */
export function initToolbar(actions) {
  const difficulty = required(
    '[data-role="difficulty"]'
  );

  const solution = required(
    '[data-role="solution"]'
  );

  const lockSeed = required(
    '[data-role="lock-seed"]'
  );

  const zoomOutput = required(
    '[data-role="zoom"]'
  );

  let zoom = 0.75;

  difficulty.addEventListener('change', () => {
    actions.onDifficulty(difficulty.value);
  });

  solution.addEventListener('change', () => {
    actions.onSolution(solution.checked);
  });

  lockSeed.addEventListener('change', () => {
    actions.onLockSeed(lockSeed.checked);
  });

  required('[data-action="regenerate"]')
    .addEventListener('click', actions.onRegenerate);

  required('[data-action="zoom-in"]')
    .addEventListener('click', zoomIn);

  required('[data-action="zoom-out"]')
    .addEventListener('click', zoomOut);

  required('[data-action="theme"]')
    .addEventListener('click', () => {
      const current = document.documentElement.dataset.theme;
      const nextTheme = current === 'dark'
        ? 'light'
        : 'dark';

      actions.onTheme(nextTheme);
    });

  required('[data-action="toggle-sidebar"]')
    .addEventListener('click', () => {
      document
        .querySelector('[data-region="sidebar"]')
        ?.classList.toggle('is-open');
    });

  required('[data-action="toggle-settings"]')
    .addEventListener('click', () => {
      document
        .querySelector('[data-region="settings"]')
        ?.classList.toggle('is-open');
    });

  function setZoom(nextZoom, notify = true) {
    zoom = Math.min(
      1.5,
      Math.max(0.35, Number(nextZoom))
    );

    const label = `${Math.round(zoom * 100)}%`;

    zoomOutput.value = label;
    zoomOutput.textContent = label;

    if (notify) {
      actions.onZoom(zoom);
    }
  }

  function zoomIn() {
    setZoom(zoom + 0.1);
  }

  function zoomOut() {
    setZoom(zoom - 0.1);
  }

  function toggleSolution() {
    solution.checked = !solution.checked;
    actions.onSolution(solution.checked);
  }

  function sync(state) {
    difficulty.value = state.difficulty || 'medium';
    solution.checked = Boolean(state.showSolution);
    lockSeed.checked = Boolean(state.lockSeed);
    setZoom(state.zoom || 0.75, false);
  }

  function setDifficulty(value) {
    difficulty.value = value;
  }

  return {
    zoomIn,
    zoomOut,
    toggleSolution,
    sync,
    setDifficulty,
  };
}

function required(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(
      `Required toolbar element is missing: ${selector}`
    );
  }

  return element;
}
