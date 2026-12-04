# Database

Optional MySQL 5.7+ / MariaDB 10.3+ persistence. The app works fully with localStorage when
disabled (set db.enabled = false in config.php).

## Setup
1. Create a database: CREATE DATABASE puzzleforge CHARACTER SET utf8mb4;
2. Import: mysql -u root -p puzzleforge < database/schema.sql
3. Set db.enabled = true and fill credentials in config/config.php.

## Tables

| Table | Purpose |
|---|---|
| projects | Saved book projects (title, settings JSON, owner token) |
| presets | Per-puzzle named setting presets |
| word_lists | User-imported word lists |

## Security notes
- owner_token is an anonymous 32-hex cookie. No login in Phase 1.
- All queries use PDO prepared statements.
- Schema is designed to be extendable for accounts in a later phase.
