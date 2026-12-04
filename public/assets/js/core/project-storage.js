/**
 * Purpose: serialise and restore complete book projects to/from localStorage.
 * Inputs/outputs: project objects -> JSON persistence and optional PHP sync.
 * Dependencies: core/storage.js, core/api-client.js.
 */
import { loadLocal, saveLocal } from './storage.js';
import { apiRequest } from './api-client.js';

const STORE = 'projects';

/** @returns {object[]} */
export function listLocalProjects() {
  return loadLocal(STORE, []);
}

/**
 * Save a project locally (and sync to the server when available).
 * @param {object} project  Must include id, title, bookSettings, entries.
 */
export async function saveProject(project) {
  if (!project?.id) {
    throw new Error('Project must have an id.');
  }
  const projects = listLocalProjects();
  const idx = projects.findIndex((p) => p.id === project.id);
  const record = { ...project, updatedAt: new Date().toISOString() };
  if (idx >= 0) {
    projects[idx] = record;
  } else {
    projects.push(record);
  }
  saveLocal(STORE, projects);

  await apiRequest('projects', {
    method: 'POST',
    body: JSON.stringify(record),
  }).catch(() => {
    /* silently ignore when DB is unavailable */
  });

  return record;
}

/**
 * Load a single project by id (local only for now).
 * @param {string} id
 * @returns {object|null}
 */
export function loadProject(id) {
  return listLocalProjects().find((p) => p.id === id) ?? null;
}

/** Delete a project by id from localStorage. */
export function deleteProject(id) {
  const projects = listLocalProjects().filter((p) => p.id !== id);
  saveLocal(STORE, projects);
}

/** Export a project as a downloadable JSON file. */
export function exportProjectJson(project) {
  const json = JSON.stringify(project, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.title || 'project'}.puzzleforge.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Read a .puzzleforge.json file and import it.
 * @returns {Promise<object>}
 */
export function importProjectJson() {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) { reject(new Error('No file chosen.')); return; }
      try {
        const text = await file.text();
        const project = JSON.parse(text);
        if (!project?.id || !Array.isArray(project?.entries)) {
          throw new Error('File is not a valid PuzzleForge project.');
        }
        resolve(project);
      } catch (err) { reject(err); }
    };
    input.click();
  });
}
