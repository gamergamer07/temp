/**
 * Purpose: connect state, puzzle plugins, schema controls, workers and preview UI.
 * Inputs/outputs: server-rendered application shell -> interactive puzzle editor.
 * Dependencies: app, core and component ES modules.
 */
import {getState, setState, subscribe} from './state.js';
import {puzzleFromUrl, writePuzzleToUrl} from './client-router.js';
import {bindShortcuts} from './shortcuts.js';
import {getPuzzle, puzzleRegistry} from '../core/registry.js';
import {resolveContent} from '../core/content-resolver.js';
import {generateInWorker} from '../core/worker-host.js';
import {loadLocal, saveLocal} from '../core/storage.js';
import {initSidebar} from '../components/sidebar-puzzle-picker.js';
import {initSettingsPanel} from '../components/settings-panel.js';
import {initToolbar} from '../components/toolbar.js';
import {initPreviewPane} from '../components/preview-pane.js';

const savedWorkspace = loadLocal('workspace', {});
const savedPuzzleId = savedWorkspace.puzzleId || 'word-search';
const requestedPuzzleId = puzzleFromUrl(savedPuzzleId);
const initialPuzzleId = getPuzzle(requestedPuzzleId)
  ? requestedPuzzleId
  : 'word-search';

setState({
  ...savedWorkspace,
  puzzleId: initialPuzzleId,
});

const preview = initPreviewPane();
let activeMeta = null;
let previewTimer = 0;
let renderVersion = 0;

const settingsPanel = initSettingsPanel({
  onChange(settings) {
    setState({
      settings,
      difficulty: 'custom',
    });

    toolbar.setDifficulty('custom');
    schedulePreview();
  },
});

const toolbar = initToolbar({
  onDifficulty(difficulty) {
    const settings = settingsPanel.applyDifficulty(difficulty);

    setState({
      difficulty,
      settings,
    });

    schedulePreview(0);
  },

  onRegenerate() {
    regenerate();
  },

  onSolution(showSolution) {
    setState({showSolution});
    schedulePreview(0);
  },

  onLockSeed(lockSeed) {
    setState({lockSeed});
  },

  onZoom(zoom) {
    setState({zoom});
    preview.setZoom(zoom);
  },

  onTheme(theme) {
    setState({theme});
    document.documentElement.dataset.theme = theme;
  },
});

initSidebar(puzzleRegistry, selectPuzzle);

bindShortcuts({
  regenerate,
  toggleSolution: toolbar.toggleSolution,
  zoomIn: toolbar.zoomIn,
  zoomOut: toolbar.zoomOut,
});

subscribe((state) => {
  saveLocal('workspace', {
    puzzleId: state.puzzleId,
    difficulty: state.difficulty,
    settings: state.settings,
    seed: state.seed,
    seedCounter: state.seedCounter,
    lockSeed: state.lockSeed,
    showSolution: state.showSolution,
    zoom: state.zoom,
    theme: state.theme,
  });
});

const initialState = getState();

toolbar.sync({
  difficulty: initialState.difficulty,
  lockSeed: initialState.lockSeed,
  showSolution: initialState.showSolution,
  zoom: initialState.zoom,
});

preview.setZoom(initialState.zoom);
document.documentElement.dataset.theme = initialState.theme;

await selectPuzzle(
  initialPuzzleId,
  initialPuzzleId === savedPuzzleId
);

async function selectPuzzle(puzzleId, preserveSavedSettings = false) {
  const puzzle = getPuzzle(puzzleId);

  if (!puzzle) {
    return;
  }

  try {
    preview.showStatus('Loading puzzle…');

    const metaUrl = new URL(
      `../puzzles/${puzzle.directory}/meta.json`,
      import.meta.url
    );

    activeMeta = await fetchJson(metaUrl);

    const current = getState();
    const canReuseSettings = preserveSavedSettings
      && current.puzzleId === puzzleId
      && Object.keys(current.settings || {}).length > 0;

    const settings = canReuseSettings
      ? current.settings
      : settingsPanel.defaults(activeMeta, current.difficulty);

    setState({
      puzzleId,
      settings,
      error: '',
    });

    writePuzzleToUrl(puzzleId);
    settingsPanel.setPuzzle(activeMeta, settings);
    schedulePreview(0);
  } catch (error) {
    preview.showError(errorMessage(error));
  }
}

function regenerate() {
  const state = getState();
  const nextCounter = state.seedCounter + 1;
  const nextSeed = state.lockSeed
    ? state.seed
    : `puzzleforge-${nextCounter}`;

  setState({
    seed: nextSeed,
    seedCounter: nextCounter,
  });

  schedulePreview(0);
}

function schedulePreview(delay = 180) {
  window.clearTimeout(previewTimer);
  previewTimer = window.setTimeout(renderPreview, delay);
}

async function renderPreview() {
  if (!activeMeta) {
    return;
  }

  const version = ++renderVersion;
  const state = getState();
  const puzzle = getPuzzle(state.puzzleId);

  if (!puzzle) {
    preview.showError('The selected puzzle plugin is not registered.');
    return;
  }

  setState({
    generating: true,
    error: '',
  });

  preview.showStatus('Generating…');

  try {
    const resolvedSettings = await resolveContent(
      activeMeta,
      state.settings
    );

    const puzzleData = await generateInWorker(
      puzzle.directory,
      resolvedSettings,
      state.seed
    );

    const validatorModule = await import(
      `../puzzles/${puzzle.directory}/validator.js`
    );

    const validation = validatorModule.validate(puzzleData);

    if (!validation.ok) {
      throw new Error(validation.errors.join(' '));
    }

    const rendererModule = await import(
      `../puzzles/${puzzle.directory}/renderer.js`
    );

    if (version !== renderVersion) {
      return;
    }

    const latestState = getState();

    const svg = rendererModule.render(puzzleData, {
      mode: latestState.showSolution ? 'solution' : 'puzzle',
      fontScale: Number(resolvedSettings.fontScale || 1),
      theme: latestState.theme,
      largePrint: Boolean(resolvedSettings.largePrint),
    });

    preview.render(svg);

    setState({
      generating: false,
      error: '',
    });
  } catch (error) {
    if (version !== renderVersion) {
      return;
    }

    const message = errorMessage(error);

    preview.showError(message);

    setState({
      generating: false,
      error: message,
    });
  }
}

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Could not load ${url.pathname}.`);
  }

  return response.json();
}

function errorMessage(error) {
  return error instanceof Error
    ? error.message
    : String(error);
}
