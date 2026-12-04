<?php
/**
 * Purpose: modal overlay for print-PDF and per-puzzle SVG export.
 * In/Out: none -> HTML bound by components/export-dialog.js.
 * Depends on: public/assets/js/components/export-dialog.js.
 */
declare(strict_types=1);
?>
<div class="modal-overlay" data-region="export-dialog" role="dialog"
     aria-label="Export" aria-modal="false" hidden>
    <div class="modal-box">
        <header class="modal-box__header">
            <h2>Export</h2>
            <button type="button" data-action="close-export" aria-label="Close">×</button>
        </header>
        <div class="modal-box__body">
            <p>Use your browser's <strong>Save as PDF</strong> option when the print dialog opens.</p>
            <button type="button" data-action="export-print" class="btn-primary">
                Print / Save as PDF
            </button>
            <button type="button" data-action="export-svg">
                Download current puzzle SVG
            </button>
        </div>
        <p class="modal-box__status" data-role="export-status" aria-live="polite"></p>
    </div>
</div>
