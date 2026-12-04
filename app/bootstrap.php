<?php
/**
 * Purpose: load config, register the autoloader, start the session, load helpers.
 * In/Out: none -> defines PF_ROOT, PF_CONFIG and the PuzzleForge autoloader.
 * Depends on: config/config.php (falls back to config.sample.php), app/helpers.php
 */
declare(strict_types=1);

define('PF_ROOT', dirname(__DIR__));

$configFile = PF_ROOT . '/config/config.php';
if (!is_file($configFile)) {
    $configFile = PF_ROOT . '/config/config.sample.php';
}
define('PF_CONFIG', require $configFile);

error_reporting(E_ALL);
ini_set('display_errors', (PF_CONFIG['debug'] ?? false) ? '1' : '0');

spl_autoload_register(static function (string $class): void {
    if (!str_starts_with($class, 'PuzzleForge\\')) {
        return;
    }
    $rest = substr($class, strlen('PuzzleForge\\'));
    $map  = ['Controllers\\' => 'controllers/', 'Models\\' => 'models/'];
    foreach ($map as $prefix => $dir) {
        if (str_starts_with($rest, $prefix)) {
            $file = PF_ROOT . '/app/' . $dir . substr($rest, strlen($prefix)) . '.php';
            if (is_file($file)) { require $file; }
            return;
        }
    }
    $file = PF_ROOT . '/app/' . $rest . '.php';
    if (is_file($file)) { require $file; }
});

require PF_ROOT . '/app/helpers.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);
}
PuzzleForge\owner_token();
