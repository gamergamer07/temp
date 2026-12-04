<?php
/**
 * Purpose: host the schema-generated puzzle settings form.
 * In/Out: puzzle meta schema -> controls inserted by settings-panel.js.
 * Depends on: public/assets/js/components/settings-panel.js.
 */
declare(strict_types=1);
?>
<aside class="settings-panel" data-region="settings" aria-label="Puzzle settings">
    <div class="settings-panel__heading">
        <h1 data-role="puzzle-name">Puzzle</h1>
        <p data-role="puzzle-description"></p>
    </div>
    <form data-role="settings-form"></form>
</aside>
