# Changelog

## Phase 1 — 2026-12-04
- Skeleton, docs, PHP shell (front controller, router, PDO wrapper, layout + 4 partials, API stubs 501).
- Core engine: rng, registry, schema-form, content-resolver, worker-host, worker-entry, page-layout,
  storage, api-client, i18n, shapes (8 masks).
- App shell + components: toolbar, sidebar picker, settings panel, preview pane.
- Data: trim-sizes, themes, 3 original word lists + index; lang/en.json.
- Puzzles: Word Search (8 shapes, 2/4/8 directions, hidden message), Sudoku (4/6/9/12, X-diagonal, unique).
- Tests: browser runner + word-search.test.js, sudoku.test.js.
- tools/make-zip.php packager.

## Phase 2 — 2026-12-05
- [Phase 2] Added core/book-builder.js: page assembly, difficulty ramp, batch generate (core/book-builder.js).
- [Phase 2] Added core/export-print.js: @page CSS, full-book print-to-PDF pipeline (core/export-print.js).
- [Phase 2] Added core/export-svg.js: single SVG download helper (core/export-svg.js).
- [Phase 2] Added core/presets.js: localStorage preset CRUD (core/presets.js).
- [Phase 2] Added core/project-storage.js: project serialise/restore, JSON export/import (core/project-storage.js).
- [Phase 2] Added components: page-list, book-settings-panel, export-dialog, batch-add-dialog, preset-manager (components/).
- [Phase 2] Added PHP partials: page-list, book-settings, export-dialog, batch-dialog, preset-manager (app/views/partials/).
- [Phase 2] Added CSS: page-list.css, book-settings.css, modals.css, preset-manager.css (css/components/).
- [Phase 2] Added database/schema.sql: projects, presets, word_lists tables (database/schema.sql).
- [Phase 2] Added app/models/: ProjectModel, PresetModel, WordListModel (app/models/).
- [Phase 2] Updated ApiController: real CRUD with graceful 501 fallback (app/controllers/ApiController.php).
- [Phase 2] Updated config/routes.php: added DELETE /api/projects (config/routes.php).
- [Phase 2] Updated app/views/pages/home.php and layouts/app.php to include Phase 2 regions (app/views/).
- [Phase 2] Added tools/check-docs.php: file header, line-limit and README coverage checker (tools/check-docs.php).
- [Phase 2] Added tools/new-puzzle.php: puzzle plugin scaffolder (tools/new-puzzle.php).
