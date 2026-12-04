# UI components

| File | Contains | Exports/API | Depends on | Edit when |
|---|---|---|---|---|
| preview-pane.js | SVG preview, status and zoom | initPreviewPane | Preview partial/CSS | Changing preview behaviour |
| settings-panel.js | Schema form integration | initSettingsPanel | core/schema-form.js | Changing settings-panel behaviour |
| sidebar-puzzle-picker.js | Searchable puzzle list | initSidebar | Registry, sidebar partial/CSS | Changing puzzle selection UI |
| toolbar.js | Global editor actions | initToolbar | Toolbar partial/CSS | Changing toolbar behaviour |
| page-list.js | Ordered book page list with drag/drop | initPageList | DOM | Changing page list UI |
| book-settings-panel.js | Book-level settings form | initBookSettingsPanel | DOM | Changing book settings form |
| export-dialog.js | Print/SVG export modal | initExportDialog | export-print, export-svg | Changing export UI |
| batch-add-dialog.js | Batch puzzle generator modal | initBatchAddDialog | book-builder | Changing batch add UI |
| preset-manager.js | Preset CRUD toolbar | initPresetManager | core/presets | Changing preset management |
