<?php
/**
 * Purpose: tiny global helpers (escaping, config, asset urls, CSRF, owner token, JSON output).
 * In/Out: assorted scalars -> strings / JSON responses.
 * Depends on: PF_CONFIG, PF_ROOT
 */
declare(strict_types=1);

namespace PuzzleForge;

function config(string $key, mixed $default = null): mixed
{
    $node = PF_CONFIG;
    foreach (explode('.', $key) as $part) {
        if (!is_array($node) || !array_key_exists($part, $node)) { return $default; }
        $node = $node[$part];
    }
    return $node;
}

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function base_path(): string
{
    return rtrim((string) config('base_path', ''), '/');
}

function asset(string $path): string
{
    return base_path() . '/assets/' . ltrim($path, '/');
}

function view(string $template, array $data = []): void
{
    extract($data, EXTR_SKIP);
    require PF_ROOT . '/app/views/' . $template . '.php';
}

function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function verify_csrf(): bool
{
    $sent = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($_POST['csrf'] ?? '');
    return is_string($sent) && $sent !== '' && hash_equals($_SESSION['csrf'] ?? '', $sent);
}

function owner_token(): string
{
    if (!empty($_COOKIE['pf_owner'])) {
        $token = preg_replace('/[^a-f0-9]/', '', (string) $_COOKIE['pf_owner']);
        if (strlen($token) === 32) { return $token; }
    }
    $token = bin2hex(random_bytes(16));
    setcookie('pf_owner', $token, [
        'expires'  => time() + 60 * 60 * 24 * 365 * 2,
        'path'     => base_path() . '/',
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    $_COOKIE['pf_owner'] = $token;
    return $token;
}

function json_out(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function json_input(): array
{
    $max = (int) config('limits.max_payload_bytes', 1048576);
    $raw = file_get_contents('php://input', false, null, 0, $max + 1) ?: '';
    if (strlen($raw) > $max) { json_out(['error' => 'Payload too large'], 413); }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}
