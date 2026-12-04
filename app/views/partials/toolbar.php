<?php
/**
 * Purpose: provide global puzzle actions and preview controls.
 * In/Out: static shell -> controls bound by components/toolbar.js.
 * Depends on: public/assets/js/components/toolbar.js.
 */
declare(strict_types=1);
?>
<header class="toolbar" aria-label="Puzzle toolbar">
    <strong class="toolbar__brand">PuzzleForge</strong>
    <button type="button" data-action="toggle-sidebar" aria-label="Open puzzle picker">Puzzles</button>
    <label>
        Difficulty
        <select data-role="difficulty">
            <option value="easy">Easy</option>
            <option value="medium" selected>Medium</option>
            <option value="hard">Hard</option>
            <option value="expert">Expert</option>
            <option value="custom">Custom</option>
        </select>
    </label>
    <button type="button" data-action="regenerate">Regenerate</button>
    <label><input type="checkbox" data-role="lock-seed"> Lock seed</label>
    <label><input type="checkbox" data-role="solution"> Show solution</label>
    <button type="button" data-action="zoom-out" aria-label="Zoom out">-</button>
    <output data-role="zoom">75%</output>
    <button type="button" data-action="zoom-in" aria-label="Zoom in">+</button>
    <button type="button" data-action="theme">Theme</button>
    <button type="button" data-action="toggle-settings">Settings</button>
</header>
