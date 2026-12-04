<?php
/**
 * Purpose: route table "METHOD /path" => [ControllerClass, method].
 * In/Out: returns array consumed by PuzzleForge\Router::dispatch().
 * Depends on: app/controllers/*.php.
 */
declare(strict_types=1);

return [
    'GET /'                   => ['PageController', 'home'],
    'GET /api/health'         => ['ApiController', 'health'],
    'GET /api/projects'       => ['ApiController', 'listProjects'],
    'POST /api/projects'      => ['ApiController', 'saveProject'],
    'DELETE /api/projects'    => ['ApiController', 'deleteProject'],
    'GET /api/presets'        => ['ApiController', 'listPresets'],
    'POST /api/presets'       => ['ApiController', 'savePreset'],
    'GET /api/word-lists'     => ['ApiController', 'listWordLists'],
    'POST /api/word-lists'    => ['ApiController', 'saveWordList'],
];
