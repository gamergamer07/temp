/**
 * Purpose: resolve schema-declared JSON content before pure generation.
 * Inputs/outputs: puzzle metadata and settings -> settings with resolved content.
 * Dependencies: browser fetch and public/assets/data JSON files.
 */
export async function resolveContent(meta, settings) {
  const resolvedSettings = structuredClone(settings);

  for (const definition of meta.settings || []) {
    const resolver = definition.resolve;
    const selectedValue = resolvedSettings[definition.key];

    if (!resolver || selectedValue === undefined || selectedValue === '') {
      continue;
    }

    const relativePath = resolver.from.replace(
      '{value}',
      encodeURIComponent(String(selectedValue))
    );

    const [filePath, fragment = ''] = relativePath.split('#');
    const url = new URL(`../../data/${filePath}`, import.meta.url);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `Could not load content for ${definition.label}.`
      );
    }

    let value = await response.json();

    for (const key of fragment.split('.').filter(Boolean)) {
      value = value?.[key];
    }

    if (value === undefined) {
      throw new Error(
        `Resolved content for ${definition.label} is missing.`
      );
    }

    resolvedSettings[resolver.into] = structuredClone(value);
  }

  return resolvedSettings;
}
