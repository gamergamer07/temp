# PuzzleForge — Project Map (read this first)

## AI WORKFLOW (mandatory)
1. Read this file.
2. Read ONLY the README.md of the folder(s) you must change.
3. Open ONLY the target files. Never open unrelated files.
4. After every change: update the affected README row(s) and add one line to docs/CHANGELOG.md.
5. Run php tools/check-docs.php (Phase 2) before finishing.

## Purpose
Web app for KDP puzzle-book publishers: pick a puzzle type, customize it, preview at true page
size, assemble a book, export a print-ready interior PDF with an answer section.

## Architecture summary (10 lines)
1. Vanilla ES modules in the browser; PHP 8.1 only serves the shell and persistence APIs.
2. Each puzzle is a plugin folder: meta.json, generator.js, renderer.js, validator.js, README.md.
3. Adding a puzzle touches that folder + ONE line in core/registry.js.
4. Data flow: settings JSON + seed -> generate() -> puzzle JSON -> render() -> SVG string.
5. Generators are pure: no DOM, no fetch, no globals. All randomness via core/rng.js.
6. Content (word lists, quotes) is resolved BEFORE generate by core/content-resolver.js.
7. The settings UI is generated from meta.json by core/schema-form.js. Never hand-code a control.
8. Heavy generation runs in a generic module worker (core/worker-host.js + core/worker-entry.js).
9. Every UI region = one JS component + one CSS file + one PHP partial.
10. Config over code: trim sizes, themes, shapes, word lists, difficulty presets live in JSON.

## Folder table
| Path | Purpose |
|---|---|
| docs/ | Architecture, conventions, task routing, decisions, changelog |
| public/ | Web root (document root points here) |
| public/assets/css/ | Design tokens, base, layout, one file per component |
| public/assets/js/app/ | Bootstrap, state store, router, keyboard shortcuts |
| public/assets/js/core/ | Engine: rng, registry, schema-form, worker, page layout, storage, api |
| public/assets/js/core/shapes/ | Shared shape masks |
| public/assets/js/components/ | One file per UI region |
| public/assets/js/puzzles/ | One folder per puzzle (plugin) |
| public/assets/data/ | trim-sizes, themes, word lists |
| public/assets/lang/ | Interface strings (en.json) |
| app/ | PHP front controller, router, DB, controllers, views |
| config/ | config.sample.php, routes.php |
| tests/ | Browser test runner + per-puzzle tests |
| tools/ | make-zip, scaffolder + docs checker (Phase 2) |

## Status
Phase 1 complete: skeleton, docs, PHP shell, core engine, schema UI, live preview, Word Search, Sudoku.
Phase 2 next: book builder, page layout, print/PDF export, presets, save/load, MySQL, tools/.
