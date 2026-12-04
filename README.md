# PuzzleForge

Generate print-ready puzzle books (KDP interiors) in the browser. No build step, no npm.

## Requirements
- PHP 8.1+ (Apache with mod_rewrite, or the PHP built-in server)
- MySQL 5.7+/MariaDB 10.3+ (OPTIONAL, the app works fully without a database)
- A modern browser (ES modules + module web workers)

## Quick start (Windows, macOS, Linux)
From the PROJECT ROOT (not public/):
    php -S localhost:8000
- App:   http://localhost:8000/public/
- Tests: http://localhost:8000/tests/
In config/config.php set 'base_path' => '/public' when using this URL.

## XAMPP (Windows)
1. Copy the folder to C:\xampp\htdocs\puzzleforge
2. Copy config/config.sample.php to config/config.php and set 'base_path' => '/puzzleforge/public'
3. Open http://localhost/puzzleforge/public/
mod_rewrite is enabled in XAMPP by default (AllowOverride All in httpd.conf).

## Shared hosting
Set the domain's document root to public/. Never upload config/config.php to version control.

## Build a zip
php tools/make-zip.php  -> dist/puzzleforge-YYYY-MM-DD.zip (needs ext-zip, on by default in XAMPP).

## For AI maintainers
Read PROJECT_MAP.md first.
