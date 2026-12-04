# Application modules

| File | Contains | Exports/API | Depends on | Edit when |
|---|---|---|---|---|
| bootstrap.js | Main application composition and preview pipeline | Page entry point | core modules, components | Changing high-level data flow |
| client-router.js | Puzzle URL query handling | puzzleFromUrl, writePuzzleToUrl | History API | Changing browser navigation |
| shortcuts.js | Keyboard shortcuts | bindShortcuts | DOM | Adding or changing shortcuts |
| state.js | Serializable state store | getState, setState, subscribe, resetState | structuredClone | Adding global editor state |
