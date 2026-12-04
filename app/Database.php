<?php
/**
 * Purpose: lazily create the optional PDO connection.
 * In/Out: configuration -> PDO connection or null when persistence is disabled.
 * Depends on: app/helpers.php, PDO.
 */
declare(strict_types=1);

namespace PuzzleForge;

use PDO;
use PDOException;

final class Database
{
    private static ?PDO $connection = null;

    public static function enabled(): bool
    {
        return (bool) config('db.enabled', false);
    }

    public static function connection(): ?PDO
    {
        if (!self::enabled()) {
            return null;
        }
        if (self::$connection instanceof PDO) {
            return self::$connection;
        }

        $host = (string) config('db.host', '127.0.0.1');
        $port = (int) config('db.port', 3306);
        $name = (string) config('db.name', 'puzzleforge');
        $charset = (string) config('db.charset', 'utf8mb4');
        $dsn = "mysql:host={$host};port={$port};dbname={$name};charset={$charset}";

        try {
            self::$connection = new PDO(
                $dsn,
                (string) config('db.user', ''),
                (string) config('db.pass', ''),
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false,
                ]
            );
        } catch (PDOException) {
            return null;
        }

        return self::$connection;
    }
}
