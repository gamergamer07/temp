/**
 * Purpose: render, search and select registered puzzle plugins.
 * Inputs/outputs: registry and selection callback -> interactive puzzle list.
 * Dependencies: browser DOM.
 */
export function initSidebar(registry, onSelect) {
  const list = document.querySelector(
    '[data-role="puzzle-list"]'
  );

  const search = document.querySelector(
    '[data-role="puzzle-search"]'
  );

  if (!list || !search) {
    throw new Error('Puzzle picker markup is missing.');
  }

  function render(query = '') {
    const normalizedQuery = query
      .trim()
      .toLowerCase();

    const matches = registry.filter((puzzle) => {
      const searchable = [
        puzzle.name,
        puzzle.category,
        `tier ${puzzle.tier}`,
      ].join(' ').toLowerCase();

      return searchable.includes(normalizedQuery);
    });

    list.replaceChildren();

    if (matches.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'sidebar__empty';
      empty.textContent = 'No puzzles match this search.';
      list.append(empty);
      return;
    }

    for (const puzzle of matches) {
      const button = document.createElement('button');
      const name = document.createElement('span');
      const tier = document.createElement('small');

      button.type = 'button';
      button.className = 'sidebar__puzzle';
      button.dataset.puzzleId = puzzle.id;

      name.textContent = puzzle.name;
      tier.textContent = `Tier ${puzzle.tier}`;

      button.append(name, tier);

      button.addEventListener('click', async () => {
        markSelected(puzzle.id);
        await onSelect(puzzle.id);

        if (window.matchMedia('(max-width: 800px)').matches) {
          document
            .querySelector('[data-region="sidebar"]')
            ?.classList.remove('is-open');
        }
      });

      list.append(button);
    }
  }

  function markSelected(puzzleId) {
    for (const button of list.querySelectorAll(
      '[data-puzzle-id]'
    )) {
      const selected = button.dataset.puzzleId === puzzleId;

      button.classList.toggle('is-selected', selected);
      button.setAttribute(
        'aria-current',
        selected ? 'true' : 'false'
      );
    }
  }

  search.addEventListener('input', () => {
    render(search.value);
  });

  render();

  return {
    render,
    markSelected,
  };
}
