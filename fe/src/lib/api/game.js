import { request, shouldMock, loadMockGames, saveMockGames } from '../api';
import { INITIAL_GAMES } from '@/data/initial-games';

function loadFallbackGames() {
  return loadMockGames() ?? INITIAL_GAMES;
}

function applyFilters(games, params) {
  let result = [...games];

  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.developer.toLowerCase().includes(q) ||
        g.genre?.toLowerCase().includes(q)
    );
  }

  if (params.rating) {
    result = result.filter((g) => g.rating === params.rating);
  }

  if (params.platform) {
    result = result.filter((g) => g.platforms?.includes(params.platform));
  }

  if (params.status) {
    result = result.filter((g) => g.status === params.status);
  }

  if (params.trending === 'true') {
    try {
      const trendingIds = JSON.parse(localStorage.getItem('igrs_trending_ids') || '[]');
      if (trendingIds.length) {
        result = trendingIds.map((id) => result.find((g) => g.id === id)).filter(Boolean);
      }
    } catch { /* JSON parse failure — ignore */ }
  }

  if (params.sort) {
    const order = params.order === 'asc' ? 1 : -1;
    result.sort((a, b) => {
      const va = a[params.sort] || '';
      const vb = b[params.sort] || '';
      return va < vb ? -order : va > vb ? order : 0;
    });
  } else {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return result;
}

export async function getGames(params = {}) {
  if (!shouldMock()) {
    try {
      return await request('GET', '/games', { params });
    } catch { /* fallback to mock */ }
  }

  const games = loadFallbackGames();
  const filtered = applyFilters(games, params);
  const limit = Number(params.limit) || filtered.length;
  const offset = Number(params.offset) || 0;
  const paginated = filtered.slice(offset, offset + limit);

  return { data: paginated, total: filtered.length, limit, offset };
}

export async function getGame(id) {
  if (!shouldMock()) {
    try {
      return await request('GET', `/games/${id}`);
    } catch { /* fallback to mock */ }
  }

  const games = loadFallbackGames();
  const game = games.find((g) => g.id === id);
  if (!game) throw new Error('Game not found');
  return { data: game };
}

export async function createGame(data) {
  if (!shouldMock()) {
    try {
      return await request('POST', '/games', { body: data });
    } catch { /* fallback to mock */ }
  }

  const games = loadFallbackGames();
  const newGame = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  saveMockGames([newGame, ...games]);
  return { data: newGame };
}

export async function updateGame(id, data) {
  if (!shouldMock()) {
    try {
      return await request('PUT', `/games/${id}`, { body: data });
    } catch { /* fallback to mock */ }
  }

  const games = loadFallbackGames();
  const updated = games.map((g) => (g.id === id ? { ...g, ...data } : g));
  saveMockGames(updated);
  return { data: updated.find((g) => g.id === id) };
}

export async function deleteGame(id) {
  if (!shouldMock()) {
    try {
      return await request('DELETE', `/games/${id}`);
    } catch { /* fallback to mock */ }
  }

  const games = loadFallbackGames();
  saveMockGames(games.filter((g) => g.id !== id));
  return { message: 'Game deleted' };
}

export async function toggleGameStatus(id) {
  const { data: game } = await getGame(id);
  const newStatus = game.status === 'published' ? 'draft' : 'published';
  return updateGame(id, { status: newStatus });
}
