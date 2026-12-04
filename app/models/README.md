# Models

| File | Contains | Public API | Depends on | Edit when |
|---|---|---|---|---|
| ProjectModel.php | PDO CRUD for projects table | list, upsert, findById, delete | Database, helpers | Changing project persistence |
| PresetModel.php | PDO CRUD for presets table | listByPuzzle, upsert, delete | Database, helpers | Changing preset persistence |
| WordListModel.php | PDO CRUD for word_lists table | list, save | Database, helpers | Changing word list persistence |
