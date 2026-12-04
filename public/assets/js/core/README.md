# Core JavaScript modules

| File/folder | Contains | Exports/API | Depends on | Edit when |
|---|---|---|---|---|
| api-client.js | Optional persistence requests | apiRequest | PHP API | Changing API transport |
| book-builder.js | Book page assembly and batch generation | buildBook, batchGenerate | page-layout | Changing book structure |
| content-resolver.js | Schema-declared JSON content loading | resolveContent | assets/data | Adding generic content resolution |
| export-print.js | Full-book print-to-PDF pipeline | printBook | book-builder, worker-host, renderers | Changing print export |
| export-svg.js | Single SVG file download | downloadSvg | Blob/URL APIs | Changing SVG export |
| i18n.js | Language loading and lookup | loadLanguage, translate | assets/lang | Changing translation plumbing |
| page-layout.js | Trim and safe-area geometry | calculatePageLayout | Trim data | Changing page calculations |
| presets.js | Per-puzzle preset CRUD | loadPresets, savePreset, deletePreset | storage | Changing preset storage |
| project-storage.js | Project serialise, restore, export, import | saveProject, loadProject, deleteProject, exportProjectJson, importProjectJson | storage, api-client | Changing project persistence |
| registry.js | Installed puzzle list | puzzleRegistry, getPuzzle | Puzzle folders | Adding/removing a puzzle |
| rng.js | Deterministic random source | createRng | None | Changing project-wide randomness |
| schema-form.js | Metadata-driven form controls | defaultsFromMeta, applyDifficulty, renderSchemaForm, readSchemaForm | DOM | Adding a generic setting type |
| storage.js | localStorage wrapper | saveLocal, loadLocal, removeLocal | localStorage | Changing local persistence |
| worker-entry.js | Generator worker runtime | Worker message API | Generators, rng | Changing worker execution |
| worker-host.js | Worker management and fallback | generateInWorker, terminateWorker | worker-entry | Changing job dispatch |
| shapes/ | Shared shape-mask registry | See shapes/README.md | Mask modules | Adding a shared grid shape |
