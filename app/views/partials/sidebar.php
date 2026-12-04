<?php
/**
 * Purpose: host the searchable puzzle picker.
 * In/Out: static shell -> puzzle buttons created by sidebar-puzzle-picker.js.
 * Depends on: public/assets/js/components/sidebar-puzzle-picker.js.
 */
declare(strict_types=1);
?>
<aside class="sidebar" data-region="sidebar" aria-label="Puzzle picker">
    <label class="sidebar__search">
        <span>Search puzzles</span>
        <input type="search" data-role="puzzle-search" autocomplete="off">
    </label>
    <nav data-role="puzzle-list" aria-live="polite"></nav>
</aside>
