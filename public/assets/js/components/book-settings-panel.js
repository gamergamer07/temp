/**
 * Purpose: bind book-level settings form controls to the book state.
 * Inputs/outputs: form input events -> book settings patch callbacks.
 * Dependencies: browser DOM, trim-sizes.json.
 */

export function initBookSettingsPanel({ onChange }) {
  const panel = document.querySelector('[data-region="book-settings"]');
  if (!panel) return { sync() {}, setTrims() {} };

  const form = panel.querySelector('[data-role="book-settings-form"]');
  if (!form) return { sync() {}, setTrims() {} };

  form.addEventListener('input', () => onChange(readForm(form)));
  form.addEventListener('change', () => onChange(readForm(form)));

  function sync(settings) {
    for (const [key, value] of Object.entries(settings)) {
      const el = form.elements.namedItem(key);
      if (!el) continue;
      if (el.type === 'checkbox') {
        el.checked = Boolean(value);
      } else {
        el.value = String(value ?? '');
      }
    }
  }

  function setTrims(trimList) {
    const select = form.elements.namedItem('trimId');
    if (!select) return;
    select.replaceChildren();
    for (const trim of trimList) {
      const opt = document.createElement('option');
      opt.value = trim.id;
      opt.textContent = trim.label;
      select.append(opt);
    }
  }

  return { sync, setTrims };
}

function readForm(form) {
  const data = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    if (el.type === 'checkbox') {
      data[el.name] = el.checked;
    } else if (el.type === 'number') {
      data[el.name] = el.value === '' ? undefined : Number(el.value);
    } else {
      data[el.name] = el.value;
    }
  }
  return data;
}
