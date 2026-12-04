-- Purpose: optional MySQL/MariaDB persistence schema for PuzzleForge.
-- In/Out: empty database -> projects, presets and word_lists tables.
-- Depends on: MySQL 5.7+ or MariaDB 10.3+.
-- To import: mysql -u root -p puzzleforge < database/schema.sql

CREATE TABLE IF NOT EXISTS projects (
  id           CHAR(36)     NOT NULL PRIMARY KEY,
  public_id    CHAR(12)     NOT NULL UNIQUE,
  owner_token  CHAR(32)     NOT NULL,
  title        VARCHAR(200) NOT NULL DEFAULT '',
  settings_json MEDIUMTEXT  NOT NULL,
  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
                            ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_owner (owner_token),
  INDEX idx_updated (updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS presets (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  owner_token  CHAR(32)     NOT NULL,
  puzzle_id    VARCHAR(60)  NOT NULL,
  name         VARCHAR(100) NOT NULL,
  settings_json TEXT        NOT NULL,
  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_owner_puzzle_name (owner_token, puzzle_id, name),
  INDEX idx_owner_puzzle (owner_token, puzzle_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS word_lists (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  owner_token  CHAR(32)     NOT NULL,
  name         VARCHAR(100) NOT NULL,
  words_json   MEDIUMTEXT   NOT NULL,
  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_owner (owner_token)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
