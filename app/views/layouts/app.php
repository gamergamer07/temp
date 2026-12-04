<?php
/**
 * Purpose: shared HTML document for PuzzleForge.
 * In/Out: title and page content -> complete HTML response.
 * Depends on: app/helpers.php, public assets.
 */
declare(strict_types=1);

use function PuzzleForge\asset;
use function PuzzleForge\base_path;
use function PuzzleForge\csrf_token;
use function PuzzleForge\e;
?>
<!doctype html>
<html lang="en" data-theme="light">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <title><?= e($title ?? 'PuzzleForge') ?></title>
    <link rel="stylesheet" href="<?= e(asset('css/tokens.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/base.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/layout.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/toolbar.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/sidebar.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/settings-panel.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/preview-pane.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/page-list.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/book-settings.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/modals.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('css/components/preset-manager.css')) ?>">
</head>
<body>
    <?= $content ?? '' ?>
    <script>
    window.PUZZLEFORGE = <?= json_encode([
        'basePath'  => base_path(),
        'assetBase' => asset(''),
        'csrf'      => csrf_token(),
    ], JSON_UNESCAPED_SLASHES) ?>;
    </script>
    <script type="module" src="<?= e(asset('js/app/bootstrap.js')) ?>"></script>
</body>
</html>
