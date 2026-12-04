<?php
/**
 * Purpose: scaffold a new puzzle plugin folder with all required stubs.
 * In/Out: php tools/new-puzzle.php <id> -> new puzzle folder + registry update hint.
 * Depends on: PHP 8.1+. Run from the project root.
 */
declare(strict_types=1);

$id = $argv[1] ?? '';

if (!preg_match('/^[a-z][a-z0-9-]{1,40}$/', $id)) {
    fwrite(STDERR, "Usage: php tools/new-puzzle.php <kebab-case-id>\n");
    exit(1);
}

$root   = dirname(__DIR__);
$folder = $root . '/public/assets/js/puzzles/' . $id;

if (is_dir($folder)) {
    fwrite(STDERR, "Folder already exists: {$folder}\n");
    exit(1);
}

mkdir($folder, 0775, true);

$name = ucwords(str_replace('-', ' ', $id));

$files = [
    'meta.json' => <<<EOJ
{
  "_doc": {"purpose": "{$name} puzzle schema and difficulty presets."},
  "id": "{$id}",
  "name": "{$name}",
  "category": "Logic",
  "tier": 2,
  "description": "Describe your puzzle here.",
  "settings": [
    {
      "key": "size",
      "label": "Size",
      "type": "number",
      "default": 5,
      "min": 3,
      "max": 12,
      "group": "Basics"
    }
  ],
  "difficulties": {
    "easy":   {"size": 4},
    "medium": {"size": 5},
    "hard":   {"size": 7},
    "expert": {"size": 9}
  }
}
EOJ,

    'generator.js' => <<<EOJ
/**
 * Purpose: generate deterministic {$name} puzzles.
 * Inputs/outputs: settings and seeded RNG -> plain puzzle JSON.
 * Dependencies: none.
 */
export function generate(settings, rng) {
  // TODO: implement {$name} generation.
  return {
    type: '{$id}',
    n: Number(settings.size || 5),
    solution: [],
    warnings: ['Generator not yet implemented.'],
  };
}
EOJ,

    'renderer.js' => <<<EOJ
/**
 * Purpose: render {$name} puzzles as print-safe SVG.
 * Inputs/outputs: puzzle data and render options -> SVG string.
 * Dependencies: none.
 */
export function render(puzzleData, _options = {}) {
  const size = (puzzleData.n || 5) * 10;
  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${size} \${size}">
    <rect width="\${size}" height="\${size}" fill="#fff" stroke="#000" stroke-width="1"/>
    <text x="\${size/2}" y="\${size/2}" text-anchor="middle"
      font-family="Arial,sans-serif" font-size="8" fill="#000">{$name}</text>
  </svg>\`;
}
EOJ,

    'validator.js' => <<<EOJ
/**
 * Purpose: validate {$name} puzzle structure and solution.
 * Inputs/outputs: puzzle data -> {ok, errors[]}.
 * Dependencies: none.
 */
export function validate(puzzleData) {
  const errors = [];
  if (puzzleData?.type !== '{$id}') {
    errors.push('Puzzle type must be {$id}.');
  }
  // TODO: add solution verification.
  return { ok: errors.length === 0, errors };
}
EOJ,

    'README.md' => <<<EOM
# {$name}

## Algorithm
TODO: describe the generation algorithm.

## Settings
| Setting | Meaning |
|---|---|
| size | Grid size |

## Difficulty definitions
- Easy: size 4.
- Medium: size 5.
- Hard: size 7.
- Expert: size 9.

## Time budget
TODO: document expected generation time.

## Known limits
TODO: document edge cases.
EOM,
];

foreach ($files as $filename => $content) {
    file_put_contents($folder . '/' . $filename, rtrim($content, "\r\n") . "\n");
    echo "  wrote public/assets/js/puzzles/{$id}/{$filename}\n";
}

echo "\nDone! Now add one line to public/assets/js/core/registry.js:\n";
echo "  Object.freeze({ id: '{$id}', name: '{$name}', category: 'Logic', tier: 2, cost: 1, directory: '{$id}' }),\n";
echo "Then add tests/puzzles/{$id}.test.js and update tests/runner.js.\n";
