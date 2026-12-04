<?php
/**
 * Purpose: PDO-backed CRUD for user-imported word lists.
 * In/Out: word list arrays -> persisted rows / retrieved arrays.
 * Depends on: app/Database.php, app/helpers.php.
 */
declare(strict_types=1);

namespace PuzzleForge\Models;

use PuzzleForge\Database;
use function PuzzleForge\owner_token;

final class WordListModel
{
    public static function list(): array
    {
        if (!Database::enabled() || !Database::connection()) { return []; }
        $stmt = Database::connection()->prepare(
            'SELECT id, name, created_at FROM word_lists WHERE owner_token = ? ORDER BY name'
        );
        $stmt->execute([owner_token()]);
        return $stmt->fetchAll();
    }

    public static function save(string $name, array $words): int
    {
        if (!Database::enabled() || !Database::connection()) { return 0; }
        $stmt = Database::connection()->prepare(
            'INSERT INTO word_lists (owner_token, name, words_json) VALUES (?, ?, ?)'
        );
        $stmt->execute([
            owner_token(),
            mb_substr($name, 0, 100),
            json_encode($words, JSON_UNESCAPED_UNICODE),
        ]);
        return (int) Database::connection()->lastInsertId();
    }
}
