<?php
/**
 * Purpose: render the main PuzzleForge application shell.
 * In/Out: GET / -> HTML page.
 * Depends on: app/helpers.php, app/views/pages/home.php.
 */
declare(strict_types=1);

namespace PuzzleForge\Controllers;

use function PuzzleForge\view;

final class PageController
{
    public function home(): void
    {
        view('pages/home', ['title' => 'PuzzleForge']);
    }
}
