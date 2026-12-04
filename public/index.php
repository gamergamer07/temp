<?php
/**
 * Purpose: single entry point for every web request.
 * In/Out: HTTP request -> rendered HTML or JSON.
 * Depends on: app/bootstrap.php, app/Router.php
 */
declare(strict_types=1);

require __DIR__ . '/../app/bootstrap.php';

PuzzleForge\Router::dispatch(
    $_SERVER['REQUEST_METHOD'] ?? 'GET',
    (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH)
);
