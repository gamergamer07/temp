<?php
/**
 * Purpose: PDO-backed CRUD for per-puzzle setting presets.
 * In/Out: preset data -> persisted rows / retrieved arrays.
 * Depends on: app/Database.php, app/helpers.php.
 */
declare(strict_types=1);

namespace PuzzleForge\Models;

use PuzzleForge\Database;
use function PuzzleForge\owner_token;

final class PresetModel
{
    public static function listByPuzzle(string $puzzleId): array
    {
        if (!Database::enabled() || !Database::connection()) { return []; }
        $stmt = Database::connection()->prepare(
            'SELECT name, settings_json FROM presets
             WHERE owner_token = ? AND puzzle_id = ? ORDER BY name'
        );
        $stmt->execute([owner_token(), $puzzleId]);
        return $stmt->fetchAll();
    }

    public static function upsert(
        string $puzzleId,
        string $name,
        array $settings
    ): void {
        if (!Database::enabled() || !Database::connection()) { return; }
        Database::connection()->prepare(
            'INSERT INTO presets (owner_token, puzzle_id, name, settings_json)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json)'
        )->execute([
            owner_token(),
            $puzzleId,
            mb_substr($name, 0, 100),
            json_encode($settings, JSON_UNESCAPED_UNICODE),
        ]);
    }

    public static function delete(string $puzzleId, string $name): void
    {
        if (!Database::enabled() || !Database::connection()) { return; }
        Database::connection()->prepare(
            'DELETE FROM presets WHERE owner_token = ? AND puzzle_id = ? AND name = ?'
        )->execute([owner_token(), $puzzleId, $name]);
    }
}
