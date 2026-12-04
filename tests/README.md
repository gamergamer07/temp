# Browser tests

| File/folder | Contains | API | Depends on | Edit when |
|---|---|---|---|---|
| index.html | Browser test page | Open at /tests/ | runner.js | Changing test presentation |
| runner.js | Test module executor | Imports run() modules | puzzles/*.test.js | Registering tests |
| puzzles/ | Per-puzzle deterministic tests | name and run exports | Puzzle plugins | Adding/changing a puzzle |
