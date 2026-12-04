/**
 * Purpose: display the ordered book page list and allow reordering/deletion.
 * Inputs/outputs: BookPage descriptors -> rendered list; drag/drop events.
 * Dependencies: browser DOM.
 */

export function initPageList({ onSelect, onRemove, onReorder }) {
  const container = document.querySelector('[data-region="page-list"]');
  if (!container) return { render() {} };

  let pages = [];

  function render(nextPages) {
    pages = nextPages;
    container.replaceChildren();

    if (!pages.length) {
      const empty = document.createElement('p');
      empty.className = 'page-list__empty';
      empty.textContent = 'No pages yet. Add puzzles or enable front matter.';
      container.append(empty);
      return;
    }

    const ol = document.createElement('ol');
    ol.className = 'page-list__ol';

    pages.forEach((page, index) => {
      const li = document.createElement('li');
      li.className = 'page-list__item';
      li.draggable = page.kind === 'puzzle';
      li.dataset.index = String(index);

      const label = document.createElement('span');
      label.textContent = pageLabel(page, index);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-list__remove';
      btn.setAttribute('aria-label', `Remove page ${index + 1}`);
      btn.textContent = '×';
      btn.onclick = () => onRemove?.(index);

      li.append(label, btn);
      li.addEventListener('click', (e) => {
        if (e.target !== btn) onSelect?.(index);
      });

      li.addEventListener('dragstart', () => {
        li.classList.add('is-dragging');
        li.dataset.dragIndex = String(index);
      });
      li.addEventListener('dragend', () => li.classList.remove('is-dragging'));
      li.addEventListener('dragover', (e) => {
        e.preventDefault();
        li.classList.add('drag-over');
      });
      li.addEventListener('dragleave', () => li.classList.remove('drag-over'));
      li.addEventListener('drop', (e) => {
        e.preventDefault();
        li.classList.remove('drag-over');
        const from = Number(e.dataTransfer?.getData('text') ?? li.dataset.dragIndex);
        onReorder?.(from, index);
      });
      li.addEventListener('dragstart', (e) => {
        e.dataTransfer?.setData('text', String(index));
      });

      ol.append(li);
    });

    container.append(ol);
  }

  return { render };
}

function pageLabel(page, index) {
  switch (page.kind) {
    case 'title': return 'Title page';
    case 'copyright': return 'Copyright page';
    case 'how-to-play': return 'How to play';
    case 'answer': return `Answers p.${page.pageNumber}`;
    default: {
      const count = page.entries?.length ?? 0;
      const nums = Array.from({ length: count }, (_, i) => page.entryIndex + i + 1).join(', ');
      return `Puzzle(s) #${nums}`;
    }
  }
}
