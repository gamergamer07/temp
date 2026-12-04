# Shared shape masks

Shape predicates receive normalised `x` and `y` values from `-1` to `1` and return a boolean.

| File/folder | Contains | Exports/API | Depends on | Edit when |
|---|---|---|---|---|
| index.js | Shape registry and cell conversion | getShapeMask, cellIsInside, shapeIds | masks/*.js | Registering a shape |
| masks/ | One pure predicate per shape | Default predicate exports | None | Adding or tuning a shape |
