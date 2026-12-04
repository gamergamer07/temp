# PHP application

| File/folder | Contains | API | Depends on | Edit when |
|---|---|---|---|---|
| bootstrap.php | Config, autoloading and session bootstrap | Included by public/index.php | config/, helpers.php | Changing application startup |
| Router.php | Exact route dispatcher | Router::dispatch | config/routes.php | Changing route dispatch |
| Database.php | Optional PDO connection | Database::enabled/connection | PDO, config | Changing DB connection |
| helpers.php | Escaping, config, CSRF, token and JSON helpers | PuzzleForge functions | Session, config | Changing shared PHP helpers |
| controllers/ | HTTP controllers | Public action methods | Router | Changing request handling |
| models/ | Future persistence models | None in Phase 1 | Database | Adding DB models |
| views/ | Layouts, pages and partials | Included PHP templates | Helpers | Changing server-rendered HTML |
| api/ | Reserved API support modules | None in Phase 1 | Controllers | Adding API-specific services |
