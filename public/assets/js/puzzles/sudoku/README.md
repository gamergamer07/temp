# Sudoku

## Algorithm

The generator builds a complete valid grid using a base pattern with seeded row, column and
symbol permutations. Sudoku X retries compatible permutations and falls back to seeded
backtracking. Clues are removed in seeded order. Each proposed removal is retained only when an
independent solution counter confirms that exactly one solution remains.

## Settings

| Setting | Meaning |
|---|---|
| Grid size | 4×4, 6×6, 9×9 or 12×12 |
| Given-cell ratio | Difficulty target when exact givens is zero |
| Exact givens | Optional target clue count |
| Rotational symmetry | Removes opposite clue pairs |
| Sudoku X | Requires both long diagonals to contain each value once |
| Symbols | Digits, letters or distinct custom characters |
| Large print | Increases rendered symbol size |

## Difficulty definitions

Difficulty presets currently use clue-density targets while preserving uniqueness:

- Easy: approximately 68% given cells.
- Medium: approximately 56% given cells.
- Hard: approximately 48% given cells.
- Expert: approximately 42% given cells.

A future phase may add a human-technique grader. Clue count alone is not presented as a formal
guarantee of solving difficulty.

## Time budget

4×4, 6×6 and 9×9 should normally complete within one second. A 12×12 or Sudoku X puzzle may take
up to five seconds. The worker keeps the interface responsive.

## Known limits

Rotational symmetry can force the final clue count one cell above the requested target. Custom
symbols are limited to one Unicode character per value. The solution validator verifies uniqueness.
