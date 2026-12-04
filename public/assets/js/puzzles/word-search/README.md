# Word Search

## Algorithm

Words are normalised to uppercase A–Z, shuffled by the seeded RNG and processed longest-first.
For each word, the generator enumerates every valid placement inside the selected shape mask,
then chooses one deterministically. Empty active cells receive hidden-message letters first and
random filler letters second.

## Settings

| Setting | Meaning |
|---|---|
| Grid size | Rows and columns, from 8 to 24 |
| Shape | Rectangle, circle, heart, star, diamond, triangle, hexagon or cross |
| Direction families | Horizontal/vertical, diagonals, or all eight directions |
| Backwards | Adds reverse directions where applicable |
| Overlap | Allows equal letters from different words to share cells |
| Word list | Bundled original animals, nature or space list |
| Word count | Requested number of words |
| Hidden message | Fills otherwise unused cells before random letters |
| Large print | Increases rendered letter size |

## Difficulty definitions

- Easy: 10×10, 7 words, two forward directions.
- Medium: 14×14, 12 words, diagonals and backwards words.
- Hard: 18×18, 18 words, all directions.
- Expert: 22×22, 24 words, all directions.

## Time budget

Generation should complete within 100 ms on a current desktop browser. If too few words fit,
generation stops with a clear message instead of returning a partial invalid puzzle.

## Known limits

Narrow shape masks may omit long words. Hidden messages longer than the unused active-cell count
are truncated. Only Latin A–Z content is accepted in Phase 1.
