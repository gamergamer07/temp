# Client JavaScript

| Folder | Contains | API | Depends on | Edit when |
|---|---|---|---|---|
| app/ | State, bootstrap, routing and shortcuts | Application entry modules | core/, components/ | Changing application composition |
| core/ | Shared deterministic engine services | Named exports | Browser APIs | Changing shared engine behaviour |
| components/ | One module per UI region | Component initialisers | DOM, core | Changing UI behaviour |
| puzzles/ | Self-contained puzzle plugins | generate/render/validate | RNG and documented core APIs | Changing puzzles |
