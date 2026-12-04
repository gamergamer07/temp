<?php
/**
 * Purpose: persistence endpoints; falls back to 501 when the DB is disabled.
 * In/Out: API requests -> JSON. Requires CSRF on writes.
 * Depends on: app/Database.php, app/models/*, app/helpers.php.
 */
declare(strict_types=1);

namespace PuzzleForge\Controllers;

use PuzzleForge\Database;
use PuzzleForge\Models\ProjectModel;
use PuzzleForge\Models\PresetModel;
use PuzzleForge\Models\WordListModel;
use function PuzzleForge\json_out;
use function PuzzleForge\json_input;
use function PuzzleForge\verify_csrf;
use function PuzzleForge\config;

final class ApiController
{
    private const MAX_TITLE    = 200;
    private const MAX_SETTINGS = 500_000; // bytes, rough guard

    public function health(): void
    {
        json_out([
            'ok'          => true,
            'database'    => Database::connection() !== null,
            'persistence' => Database::enabled() ? 'configured' : 'local-only',
        ]);
    }

    // ── Projects ──────────────────────────────────────────────────────────

    public function listProjects(): void
    {
        if (!$this->dbEnabled()) { $this->unavailable(); return; }
        json_out(['projects' => ProjectModel::list()]);
    }

    public function saveProject(): void
    {
        $this->guardWrite();
        if (!$this->dbEnabled()) { $this->unavailable(); return; }
        $data = json_input();
        $id   = $this->requireString($data['id'] ?? '', 36, 'id');
        ProjectModel::upsert($data);
        json_out(['ok' => true, 'id' => $id]);
    }

    public function deleteProject(): void
    {
        $this->guardWrite();
        if (!$this->dbEnabled()) { $this->unavailable(); return; }
        $data = json_input();
        $id   = $this->requireString($data['id'] ?? '', 36, 'id');
        ProjectModel::delete($id);
        json_out(['ok' => true]);
    }

    // ── Presets ───────────────────────────────────────────────────────────

    public function listPresets(): void
    {
        if (!$this->dbEnabled()) { $this->unavailable(); return; }
        $puzzleId = $this->requireString(
            $_GET['puzzle_id'] ?? '', 60, 'puzzle_id'
        );
        json_out(['presets' => PresetModel::listByPuzzle($puzzleId)]);
    }

    public function savePreset(): void
    {
        $this->guardWrite();
        if (!$this->dbEnabled()) { $this->unavailable(); return; }
        $data     = json_input();
        $puzzleId = $this->requireString($data['puzzleId'] ?? '', 60, 'puzzleId');
        $name     = $this->requireString($data['name'] ?? '', 100, 'name');
        $settings = is_array($data['settings'] ?? null) ? $data['settings'] : [];
        PresetModel::upsert($puzzleId, $name, $settings);
        json_out(['ok' => true]);
    }

    // ── Word lists ────────────────────────────────────────────────────────

    public function listWordLists(): void
    {
        if (!$this->dbEnabled()) { $this->unavailable(); return; }
        json_out(['wordLists' => WordListModel::list()]);
    }

    public function saveWordList(): void
    {
        $this->guardWrite();
        if (!$this->dbEnabled()) { $this->unavailable(); return; }
        $data  = json_input();
        $name  = $this->requireString($data['name'] ?? '', 100, 'name');
        $words = is_array($data['words'] ?? null) ? array_slice($data['words'], 0, 5000) : [];
        $id    = WordListModel::save($name, $words);
        json_out(['ok' => true, 'id' => $id]);
    }

    // ── Helpers ───────────────────────────────────────────────────────────

    private function guardWrite(): void
    {
        if (!verify_csrf()) {
            json_out(['error' => 'Invalid CSRF token'], 403);
        }
    }

    private function dbEnabled(): bool
    {
        return Database::enabled() && Database::connection() !== null;
    }

    private function unavailable(): void
    {
        json_out([
            'error' => 'Database persistence is unavailable. The client will use localStorage.',
        ], 501);
    }

    private function requireString(mixed $value, int $maxLen, string $field): string
    {
        if (!is_string($value) || $value === '') {
            json_out(['error' => "Field '{$field}' is required."], 422);
        }
        return mb_substr($value, 0, $maxLen);
    }
}
