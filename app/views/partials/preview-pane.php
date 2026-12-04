<?php
/**
 * Purpose: host page-accurate puzzle previews and generation status.
 * In/Out: static shell -> SVG preview inserted by preview-pane.js.
 * Depends on: public/assets/js/components/preview-pane.js.
 */
declare(strict_types=1);
?>
<main class="preview-pane" data-region="preview">
    <p class="preview-pane__status" data-role="status" aria-live="polite">Loading...</p>
    <div class="preview-pane__stage">
        <article class="preview-page" data-role="preview-page">
            <div class="preview-page__content" data-role="preview-content"></div>
        </article>
    </div>
</main>
