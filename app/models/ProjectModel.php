<?php
/**
 * Purpose: PDO-backed CRUD operations for the projects table.
 * In/Out: project arrays -> persisted rows / retrieved arrays.
 * Depends on: app/Database.php, app/helpers.php.
 */
declare(strict_types=1);

namespace PuzzleForge\Models;

use PuzzleForge\Database;
use function PuzzleForge\owner_token;

final class ProjectModel
{
    public static function enabled(): bool
    {
        return Database::enabled() && Database::connection() !== null;
    }

    public static function list(): array
    {
        if (!self::enabled()) { return []; }
        $pdo  = Database::connection();
        $stmt = $pdo->prepare(
            'SELECT id, public_id, title, created_at, updated_at
             FROM projects WHERE owner_token = ? ORDER BY updated_at DESC LIMIT 200'
        );
        $stmt->execute([owner_token()]);
        return $stmt->fetchAll();
    }

    public static function upsert(array $project): void
    {
        if (!self::enabled()) { return; }
        $pdo = Database::connection();
        $pdo->prepare(
            'INSERT INTO projects (id, public_id, owner_token, title, settings_json)
             VALUES (?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               title = VALUES(title),
               settings_json = VALUES(settings_json),
               updated_at = CURRENT_TIMESTAMP'
        )->execute([
            $project['id'],
            $project['publicId'] ?? substr(md5($project['id']), 0, 12),
            owner_token(),
            mb_substr((string)($project['title'] ?? ''), 0, 200),
            json_encode($project, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        ]);
    }

    public static function findById(string $id): array|false
    {
        if (!self::enabled()) { return false; }
        $pdo  = Database::connection();
        $stmt = $pdo->prepare(
            'SELECT * FROM projects WHERE id = ? AND owner_token = ? LIMIT 1'
        );
        $stmt->execute([$id, owner_token()]);
        return $stmt->fetch() ?: false;
    }

    public static function delete(string $id): void
    {
        if (!self::enabled()) { return; }
        Database::connection()->prepare(
            'DELETE FROM projects WHERE id = ? AND owner_token = ?'
        )->execute([$id, owner_token()]);
    }
}
