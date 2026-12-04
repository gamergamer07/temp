<?php
/**
 * Purpose: sample runtime configuration; copy to config/config.php and edit.
 * In/Out: returns a config array consumed by app/bootstrap.php.
 * Depends on: nothing. NEVER commit config.php to version control.
 */
declare(strict_types=1);

return [
    // '' when the document root is public/. Otherwise e.g. '/puzzleforge/public' or '/public'.
    'base_path' => '',
    'debug'     => true,
    'app_name'  => 'PuzzleForge',
    'db' => [
        'enabled'  => false,
        'host'     => '127.0.0.1',
        'port'     => 3306,
        'name'     => 'puzzleforge',
        'user'     => 'root',
        'pass'     => '',
        'charset'  => 'utf8mb4',
    ],
    'limits' => [
        'max_payload_bytes' => 1048576,
        'max_title_chars'   => 200,
    ],
];
