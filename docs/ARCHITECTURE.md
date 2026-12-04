# Architecture
Browser ES modules call PHP only for the page shell and persistence APIs.
Data flow: meta.json -> schema-form -> settings -> content-resolver -> generate (worker) ->
puzzleData -> renderer -> SVG -> preview. Validators verify solutions and uniqueness.
Determinism: settings + seed always produce an identical puzzle via core/rng.js.
Generators are pure (no DOM/fetch). Renderers return self-contained SVG strings in abstract units.
Print safety: black on white, no colour-only meaning, large-print toggle, no CDN fonts.
