# Decisions log
D1 Mulberry32 + FNV-1a as the only RNG; never call Math.random().
D2 Content resolved BEFORE generate() by content-resolver.js to keep generators pure.
D3 One shared module worker for all generators (dynamic import inside).
D4 Renderers return an SVG string, not DOM.
D5 Abstract SVG units + viewBox so one renderer fits every trim size.
D6 tests/ outside public/, run via php -S from project root.
D7 System font stack in Phase 1 (zero dependency, zero licence risk).
D8 KDP trim/margin numbers stored as editable data with a _source note; verify before publishing.
D9 Sudoku difficulty graded by solving technique target, not givens count alone.
D10 Project delivered as PHP installer scripts (cross-platform, PHP already required).
D11 Print export uses browser Print + @page CSS size; no server-side PDF library required.
