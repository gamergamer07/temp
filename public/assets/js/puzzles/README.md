# Puzzle plugins

| Folder | Puzzle | Contract | Depends on | Edit when |
|---|---|---|---|---|
| word-search/ | Shaped Word Search | generate, render, validate | RNG, shape masks, word-list data | Changing Word Search |
| sudoku/ | Unique standard and diagonal Sudoku | generate, render, validate | RNG supplied by worker | Changing Sudoku |

Each folder owns its schema, generator, renderer, validator and documentation. A puzzle must not
import another puzzle.
