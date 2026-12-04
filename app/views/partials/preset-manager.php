<?php
/**
 * Purpose: compact preset controls embedded in the settings panel.
 * In/Out: none -> HTML bound by components/preset-manager.js.
 * Depends on: public/assets/js/components/preset-manager.js.
 */
declare(strict_types=1);
?>
<div class="preset-manager" data-region="preset-manager" aria-label="Setting presets">
    <select data-role="preset-select" aria-label="Saved presets"></select>
    <button type="button" data-action="save-preset">Save</button>
    <button type="button" data-action="load-preset">Load</button>
    <button type="button" data-action="delete-preset">Delete</button>
</div>
