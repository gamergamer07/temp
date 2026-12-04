# Conventions
kebab-case files; 3-line header comment on every file; target 250 lines, hard limit 400.
Native ES modules only; const by default; strict equality; throw Error with showable messages.
CSS: all values from tokens.css; one file per component; dark mode via [data-theme="dark"].
PHP: declare(strict_types=1); namespace PuzzleForge; PDO prepared statements; escape output with e();
CSRF on state-changing requests. No puzzle logic in PHP, ever.
