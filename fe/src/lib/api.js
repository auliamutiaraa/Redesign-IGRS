const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export function apiError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function getAuthToken() {
  try {
    return localStorage.getItem('igrs_token');
  } catch {
    return null;
  }
}

export async function request(method, path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const headers = { 'Content-Type': 'application/json', ...options.headers };

  const token = getAuthToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(url, {
    method,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw apiError(res.status, body.message || `Request failed (${res.status})`);
  }

  return res.json();
}

export function shouldMock() {
  return USE_MOCK;
}

function loadMockGames() {
  try {
    const raw = localStorage.getItem('igrs_games');
    if (raw) return JSON.parse(raw);
  } catch { /* localStorage unavailable */ }
  return null;
}

function saveMockGames(games) {
  try {
    localStorage.setItem('igrs_games', JSON.stringify(games));
    localStorage.setItem('igrs_last_change', String(Date.now()));
  } catch { /* localStorage unavailable */ }
}

export { loadMockGames, saveMockGames };
