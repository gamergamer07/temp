<?php
/**
 * Purpose: static form shell for book-level settings.
 * In/Out: none -> HTML bound by components/book-settings-panel.js.
 * Depends on: public/assets/js/components/book-settings-panel.js.
 */
declare(strict_types=1);
?>
<section class="book-settings" data-region="book-settings" aria-label="Book settings">
    <h2>Book settings</h2>
    <form data-role="book-settings-form">
        <label>Title <input type="text" name="title" value="My Puzzle Book"></label>
        <label>Subtitle <input type="text" name="subtitle"></label>
        <label>Copyright text <input type="text" name="copyrightText"></label>
        <label>Running header <input type="text" name="header"></label>
        <label>Running footer <input type="text" name="footer"></label>
        <label>Trim size <select name="trimId"></select></label>
        <label>Puzzles per page
            <select name="puzzlesPerPage">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="4">4</option>
                <option value="6">6</option>
            </select>
        </label>
        <label>Answers per page
            <select name="answersPerPage">
                <option value="2">2</option>
                <option value="4" selected>4</option>
                <option value="6">6</option>
            </select>
        </label>
        <label><input type="checkbox" name="puzzleNumbering" checked> Puzzle numbering</label>
        <label><input type="checkbox" name="pageNumbers" checked> Page numbers</label>
        <label><input type="checkbox" name="titlePage" checked> Title page</label>
        <label><input type="checkbox" name="copyrightPage" checked> Copyright page</label>
        <label><input type="checkbox" name="howToPlayPage"> How to play page</label>
        <label><input type="checkbox" name="difficultyRamp"> Difficulty ramp (easy→hard)</label>
        <label>How to play text
            <textarea name="howToPlayText" rows="3">Fill in each puzzle and enjoy!</textarea>
        </label>
        <label>Top margin (in) <input type="number" name="topMargin" value="0.5" step="0.0625" min="0.25"></label>
        <label>Bottom margin (in) <input type="number" name="bottomMargin" value="0.5" step="0.0625" min="0.25"></label>
        <label>Inside margin (in) <input type="number" name="insideMargin" value="0.5" step="0.0625" min="0.25"></label>
        <label>Outside margin (in) <input type="number" name="outsideMargin" value="0.375" step="0.0625" min="0.125"></label>
    </form>
</section>
