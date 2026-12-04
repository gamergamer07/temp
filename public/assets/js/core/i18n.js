/**
 * Purpose: load interface strings from a single language JSON file.
 * Inputs/outputs: language and translation key -> translated text.
 * Dependencies: public/assets/lang/*.json.
 */
let messages = {};

export async function loadLanguage(language = 'en') {
  if (!/^[a-z]{2}(?:-[A-Z]{2})?$/.test(language)) {
    throw new Error('Invalid language identifier.');
  }

  const url = new URL(
    `../../lang/${language}.json`,
    import.meta.url
  );

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Language ${language} is unavailable.`
    );
  }

  messages = await response.json();
  return structuredClone(messages);
}

export function translate(key, fallback = key) {
  const value = key
    .split('.')
    .reduce(
      (current, part) => current?.[part],
      messages
    );

  return typeof value === 'string'
    ? value
    : fallback;
}
