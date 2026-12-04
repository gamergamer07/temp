/**
 * Purpose: call optional PHP persistence APIs with automatic local fallback.
 * Inputs/outputs: API path and fetch options -> availability and decoded response.
 * Dependencies: fetch and window.PUZZLEFORGE configuration.
 */
export async function apiRequest(path, options = {}) {
  const configuration = window.PUZZLEFORGE || {};
  const method = String(options.method || 'GET').toUpperCase();

  const headers = {
    Accept: 'application/json',
    ...(options.body ? {'Content-Type': 'application/json'} : {}),
    ...(method !== 'GET'
      ? {'X-CSRF-Token': configuration.csrf || ''}
      : {}),
    ...(options.headers || {}),
  };

  const basePath = configuration.basePath || '';
  const normalizedPath = String(path).replace(/^\/+/, '');

  try {
    const response = await fetch(
      `${basePath}/api/${normalizedPath}`,
      {
        ...options,
        method,
        headers,
      }
    );

    if (response.status === 501) {
      return {
        available: false,
        reason: 'disabled',
      };
    }

    const data = await decodeResponse(response);

    if (!response.ok) {
      throw new Error(
        data.error || `HTTP ${response.status}`
      );
    }

    return {
      available: true,
      data,
    };
  } catch (error) {
    return {
      available: false,
      reason: 'request-failed',
      error: error instanceof Error
        ? error.message
        : String(error),
    };
  }
}

async function decodeResponse(response) {
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    return response.json();
  }

  return {
    text: await response.text(),
  };
}
