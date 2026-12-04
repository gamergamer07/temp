/**
 * Purpose: connect the schema-generated settings form to application state.
 * Inputs/outputs: puzzle metadata and settings -> form edits and overrides.
 * Dependencies: core/schema-form.js and browser DOM.
 */
import {
  applyDifficulty,
  defaultsFromMeta,
  renderSchemaForm,
} from '../core/schema-form.js';

export function initSettingsPanel({onChange}) {
  const form = document.querySelector(
    '[data-role="settings-form"]'
  );

  const name = document.querySelector(
    '[data-role="puzzle-name"]'
  );

  const description = document.querySelector(
    '[data-role="puzzle-description"]'
  );

  if (!form || !name || !description) {
    throw new Error('Settings panel markup is missing.');
  }

  let meta = null;
  let values = {};

  function draw() {
    if (!meta) {
      return;
    }

    renderSchemaForm(
      form,
      meta,
      values,
      (nextValues) => {
        values = nextValues;
        onChange(structuredClone(nextValues));
      }
    );
  }

  return {
    setPuzzle(nextMeta, nextValues) {
      meta = structuredClone(nextMeta);
      values = structuredClone(nextValues);

      name.textContent = meta.name;
      description.textContent = meta.description;

      draw();
    },

    defaults(nextMeta, difficulty) {
      return defaultsFromMeta(
        nextMeta,
        difficulty
      );
    },

    applyDifficulty(difficulty) {
      if (!meta) {
        return {};
      }

      values = applyDifficulty(
        meta,
        values,
        difficulty
      );

      draw();

      return structuredClone(values);
    },

    getValues() {
      return structuredClone(values);
    },
  };
}
