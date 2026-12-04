/**
 * Purpose: run generators in a module worker with a main-thread fallback.
 * Inputs/outputs: plugin directory, settings and seed -> generated puzzle JSON.
 * Dependencies: worker-entry.js, rng.js and puzzle generator modules.
 */
let worker = null;
let sequence = 0;
const pendingRequests = new Map();

export async function generateInWorker(
  directory,
  settings,
  seed
) {
  if (!('Worker' in window)) {
    return generateOnMainThread(directory, settings, seed);
  }

  try {
    worker ||= createWorker();

    const requestId = ++sequence;

    return await new Promise((resolve, reject) => {
      pendingRequests.set(requestId, {
        resolve,
        reject,
      });

      worker.postMessage({
        id: requestId,
        directory,
        settings,
        seed,
      });
    });
  } catch {
    terminateWorker();
    return generateOnMainThread(directory, settings, seed);
  }
}

export function terminateWorker() {
  worker?.terminate();
  worker = null;

  for (const request of pendingRequests.values()) {
    request.reject(new Error('Puzzle worker was terminated.'));
  }

  pendingRequests.clear();
}

function createWorker() {
  const instance = new Worker(
    new URL('./worker-entry.js', import.meta.url),
    {type: 'module'}
  );

  instance.onmessage = ({data}) => {
    const request = pendingRequests.get(data.id);

    if (!request) {
      return;
    }

    pendingRequests.delete(data.id);

    if (data.ok) {
      request.resolve(data.puzzle);
    } else {
      request.reject(new Error(data.error));
    }
  };

  instance.onerror = (event) => {
    const error = new Error(
      event.message || 'Puzzle worker failed.'
    );

    for (const request of pendingRequests.values()) {
      request.reject(error);
    }

    pendingRequests.clear();
    instance.terminate();
    worker = null;
  };

  return instance;
}

async function generateOnMainThread(
  directory,
  settings,
  seed
) {
  assertSafeDirectory(directory);

  const [
    generatorModule,
    rngModule,
  ] = await Promise.all([
    import(`../puzzles/${directory}/generator.js`),
    import('./rng.js'),
  ]);

  return generatorModule.generate(
    settings,
    rngModule.createRng(seed)
  );
}

function assertSafeDirectory(directory) {
  if (!/^[a-z0-9-]+$/.test(directory)) {
    throw new Error('Invalid puzzle plugin directory.');
  }
}
