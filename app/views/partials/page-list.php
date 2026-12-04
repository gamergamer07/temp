<?php
/**
 * Purpose: static shell for the book page list panel.
 * In/Out: none -> HTML region bound by components/page-list.js.
 * Depends on: public/assets/js/components/page-list.js.
 */
declare(strict_types=1);
?>
<section class="page-list" data-region="page-list" aria-label="Book pages">
    <header class="page-list__header">
        <h2>Book pages</h2>
        <button type="button" data-action="batch-add" title="Batch add puzzles">+ Batch</button>
    </header>
    <div class="page-list__body"></div>
</section>
