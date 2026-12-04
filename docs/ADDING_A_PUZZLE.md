# Adding a puzzle
1. Copy puzzles/word-search/ as a template (or run tools/new-puzzle.php <id> in Phase 2).
2. Create meta.json, generator.js, renderer.js, validator.js, README.md.
3. Add ONE line to core/registry.js.
4. Add tests/puzzles/<id>.test.js (all difficulties x 20 seeds, validator must pass).
5. Add a CHANGELOG line and update puzzles/README.md.

Contract:
generate(settings, rng) -> puzzleData (pure, includes solution).
render(puzzleData, {mode, fontScale, theme, largePrint}) -> SVG string.
validate(puzzleData) -> {ok, errors[]}, verifies solution and, where required, uniqueness.
