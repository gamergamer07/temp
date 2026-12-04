<?php
/**
 * Purpose: match HTTP requests against config/routes.php and invoke controllers.
 * In/Out: request method/path -> controller response or HTTP 404.
 * Depends on: config/routes.php, app/controllers/*
 */
declare(strict_types=1);

namespace PuzzleForge;

final class Router
{
    public static function dispatch(string $method, string $path): void
    {
        $base = base_path();
        if ($base !== '' && str_starts_with($path, $base)) {
            $path = substr($path, strlen($base));
        }

        $path = '/' . trim($path, '/');
        if ($path === '/index.php') {
            $path = '/';
        }

        $routes = require PF_ROOT . '/config/routes.php';
        $key = strtoupper($method) . ' ' . $path;

        if (!isset($routes[$key])) {
            self::notFound($path);
            return;
        }

        [$controller, $action] = $routes[$key];
        $class = 'PuzzleForge\\Controllers\\' . $controller;

        if (!class_exists($class) || !method_exists($class, $action)) {
            self::notFound($path);
            return;
        }

        (new $class())->{$action}();
    }

    private static function notFound(string $path): void
    {
        if (str_starts_with($path, '/api/')) {
            json_out(['error' => 'Not found'], 404);
        }

        http_response_code(404);
        echo 'Not found';
    }
}
