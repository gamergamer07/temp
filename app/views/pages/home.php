<?php
/**
 * Purpose: compose all UI partials into the full application page.
 * In/Out: page request -> full application HTML.
 * Depends on: app/views/layouts/app.php, all partials.
 */
declare(strict_types=1);

ob_start();
?>
<div class="app-shell">
    <?php require PF_ROOT . '/app/views/partials/toolbar.php'; ?>
    <div class="app-shell__body">
        <?php require PF_ROOT . '/app/views/partials/sidebar.php'; ?>
        <?php require PF_ROOT . '/app/views/partials/page-list.php'; ?>
        <?php require PF_ROOT . '/app/views/partials/preview-pane.php'; ?>
        <?php require PF_ROOT . '/app/views/partials/settings-panel.php'; ?>
    </div>
    <?php require PF_ROOT . '/app/views/partials/book-settings.php'; ?>
    <?php require PF_ROOT . '/app/views/partials/export-dialog.php'; ?>
    <?php require PF_ROOT . '/app/views/partials/batch-dialog.php'; ?>
    <?php require PF_ROOT . '/app/views/partials/preset-manager.php'; ?>
</div>
<noscript>PuzzleForge requires JavaScript.</noscript>
<?php
$content = (string) ob_get_clean();
require PF_ROOT . '/app/views/layouts/app.php';
