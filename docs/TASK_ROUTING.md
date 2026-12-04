# Task routing — open these, not those
| Task | OPEN | DO NOT OPEN |
|---|---|---|
| Add a setting | puzzles/<id>/meta.json, generator.js, README.md | components/, core/schema-form.js |
| Change how settings render | core/schema-form.js | every puzzle |
| Add a shape | core/shapes/masks/<shape>.js, core/shapes/index.js | puzzles |
| Add a trim size | public/assets/data/trim-sizes.json | core/page-layout.js |
| Change the sidebar | components/sidebar-puzzle-picker.js, css/components/sidebar.css, partials/sidebar.php | core, puzzles |
| Change preview/zoom | components/preview-pane.js, css/components/preview-pane.css | renderers |
| Add a DB field | database/schema.sql, app/models/, ApiController.php | JS except core/api-client.js |
| Change wording | public/assets/lang/en.json | everything else |
