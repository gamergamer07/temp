<?php
/**
 * Purpose: modal for batch-generating multiple puzzles at once.
 * In/Out: none -> HTML bound by components/batch-add-dialog.js.
 * Depends on: public/assets/js/components/batch-add-dialog.js.
 */
declare(strict_types=1);
?>
<div class="modal-overlay" data-region="batch-dialog" role="dialog"
     aria-label="Batch add puzzles" aria-modal="false" hidden>
    <div class="modal-box">
        <header class="modal-box__header">
            <h2>Batch add puzzles</h2>
            <button type="button" data-action="close-batch" aria-label="Close">×</button>
        </header>
        <div class="modal-box__body">
            <form data-role="batch-form">
                <label>Number of puzzles
                    <input type="number" name="batchCount" value="10" min="1" max="100">
                </label>
                <label>Seed base word
                    <input type="text" name="seedBase" value="book">
                </label>
            </form>
            <button type="button" data-action="confirm-batch" class="btn-primary">Add puzzles</button>
        </div>
        <p data-role="batch-status" aria-live="polite"></p>
    </div>
</div>
