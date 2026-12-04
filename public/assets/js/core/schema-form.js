/**
 * Purpose: build all puzzle setting controls from meta.json schemas.
 * Inputs/outputs: schema and settings -> form DOM and serialisable values.
 * Dependencies: browser DOM.
 */
export function defaultsFromMeta(meta, difficulty = 'medium') {
  const defaults = Object.fromEntries(
    (meta.settings || []).map((setting) => [
      setting.key,
      structuredClone(setting.default),
    ])
  );

  return {
    ...defaults,
    ...(meta.difficulties?.[difficulty] || {}),
  };
}

export function applyDifficulty(
  meta,
  currentSettings,
  difficulty
) {
  if (difficulty === 'custom') {
    return structuredClone(currentSettings);
  }

  return {
    ...defaultsFromMeta(meta),
    ...(meta.difficulties?.[difficulty] || {}),
  };
}

export function renderSchemaForm(
  form,
  meta,
  values,
  onChange
) {
  form.replaceChildren();

  const groups = groupSettings(meta.settings || []);

  for (const [groupName, settings] of groups) {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');

    legend.textContent = groupName;
    fieldset.append(legend);

    for (const setting of settings) {
      fieldset.append(createControl(setting, values));
    }

    form.append(fieldset);
  }

  updateVisibility(form, values);

  form.oninput = () => {
    const nextValues = readSchemaForm(form, meta);
    updateVisibility(form, nextValues);
    onChange(nextValues);
  };

  form.onchange = form.oninput;
}

export function readSchemaForm(form, meta) {
  const values = {};

  for (const setting of meta.settings || []) {
    const input = form.elements.namedItem(setting.key);

    if (!input) {
      continue;
    }

    if (setting.type === 'toggle') {
      values[setting.key] = input.checked;
      continue;
    }

    if (setting.type === 'number') {
      values[setting.key] = input.value === ''
        ? Number(setting.default || 0)
        : Number(input.value);
      continue;
    }

    if (setting.type === 'list') {
      values[setting.key] = input.value
        .split(/[\n,]+/)
        .map((value) => value.trim())
        .filter(Boolean);
      continue;
    }

    values[setting.key] = input.value;
  }

  return values;
}

function groupSettings(settings) {
  const groups = new Map();

  for (const setting of settings) {
    const groupName = setting.group || 'Basics';

    if (!groups.has(groupName)) {
      groups.set(groupName, []);
    }

    groups.get(groupName).push(setting);
  }

  return groups;
}

function createControl(setting, values) {
  const wrapper = document.createElement('label');
  const title = document.createElement('span');
  const input = buildInput(setting);

  wrapper.className = 'schema-control';
  wrapper.dataset.setting = setting.key;

  if (setting.showIf) {
    wrapper.dataset.showIf = JSON.stringify(setting.showIf);
  }

  title.textContent = setting.label;
  input.name = setting.key;

  if (setting.type === 'toggle') {
    input.checked = Boolean(values[setting.key]);
  } else {
    input.value = Array.isArray(values[setting.key])
      ? values[setting.key].join('\n')
      : values[setting.key] ?? '';
  }

  wrapper.append(title, input);

  if (setting.help) {
    const help = document.createElement('small');
    help.textContent = setting.help;
    wrapper.append(help);
  }

  return wrapper;
}

function buildInput(setting) {
  if (setting.type === 'select' || setting.type === 'shape') {
    return buildSelect(setting);
  }

  if (setting.type === 'textarea' || setting.type === 'list') {
    const textarea = document.createElement('textarea');
    textarea.rows = Number(setting.rows || 4);
    return textarea;
  }

  const input = document.createElement('input');

  input.type = setting.type === 'toggle'
    ? 'checkbox'
    : setting.type === 'color'
      ? 'color'
      : setting.type === 'number'
        ? 'number'
        : 'text';

  for (const attribute of ['min', 'max', 'step']) {
    if (setting[attribute] !== undefined) {
      input[attribute] = setting[attribute];
    }
  }

  return input;
}

function buildSelect(setting) {
  const select = document.createElement('select');

  for (const option of setting.options || []) {
    const element = document.createElement('option');
    const value = typeof option === 'string'
      ? option
      : option.value;

    element.value = value;
    element.textContent = typeof option === 'string'
      ? titleCase(option)
      : option.label;

    select.append(element);
  }

  return select;
}

function updateVisibility(form, values) {
  const conditionalControls = form.querySelectorAll(
    '[data-show-if]'
  );

  for (const wrapper of conditionalControls) {
    const conditions = JSON.parse(wrapper.dataset.showIf);

    wrapper.hidden = !Object.entries(conditions).every(
      ([key, expected]) => values[key] === expected
    );
  }
}

function titleCase(value) {
  return String(value)
    .replaceAll('-', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
