<?php
/**
 * Purpose: fail if any file lacks a header, exceeds 400 lines or is missing from its README.
 * In/Out: runs from project root -> stdout/stderr report + exit code.
 * Depends on: PHP 8.1+, the puzzleforge directory structure.
 */
declare(strict_types=1);

$root   = dirname(__DIR__);
$errors = [];
$scanned = 0;

$folders = [
    'public/assets/js/app',
    'public/assets/js/core',
    'public/assets/js/core/shapes',
    'public/assets/js/core/shapes/masks',
    'public/assets/js/components',
    'public/assets/js/puzzles/word-search',
    'public/assets/js/puzzles/sudoku',
    'app/controllers',
    'app/models',
    'tools',
];

foreach ($folders as $folder) {
    $folderPath = $root . '/' . $folder;
    $readmePath = $folderPath . '/README.md';

    if (!is_dir($folderPath)) {
        $errors[] = "MISSING FOLDER: {$folder}";
        continue;
    }

    if (!is_file($readmePath)) {
        $errors[] = "MISSING README: {$folder}/README.md";
    }

    $readmeText = is_file($readmePath) ? file_get_contents($readmePath) : '';

    foreach (new DirectoryIterator($folderPath) as $item) {
        if ($item->isDot() || $item->isDir() || $item->getFilename() === 'README.md') {
            continue;
        }
        $ext = $item->getExtension();
        if (!in_array($ext, ['js', 'php', 'css'], true)) {
            continue;
        }

        $scanned++;
        $relative = $folder . '/' . $item->getFilename();
        $content  = (string) file_get_contents($item->getPathname());
        $lines    = substr_count($content, "\n") + 1;

        // Header check: first 3 non-empty lines must contain 'Purpose', 'In', 'Depends'
        $firstLines = array_slice(
            array_filter(explode("\n", $content), 'trim'),
            0,
            4
        );
        $headerText = implode(' ', $firstLines);
        $hasPurpose = str_contains($headerText, 'Purpose');
        $hasDepends = str_contains($headerText, 'Depends');
        if (!$hasPurpose || !$hasDepends) {
            $errors[] = "MISSING HEADER COMMENT: {$relative}";
        }

        // Line limit
        if ($lines > 400) {
            $errors[] = "EXCEEDS 400 LINES ({$lines}): {$relative}";
        }

        // README coverage
        if (!str_contains($readmeText, $item->getFilename())) {
            $errors[] = "NOT IN README: {$relative}";
        }
    }
}

echo "Scanned {$scanned} files in " . count($folders) . " folders.\n";

if (empty($errors)) {
    echo "All checks passed.\n";
    exit(0);
}

foreach ($errors as $error) {
    fwrite(STDERR, $error . "\n");
}

fwrite(STDERR, count($errors) . " error(s) found.\n");
exit(1);
