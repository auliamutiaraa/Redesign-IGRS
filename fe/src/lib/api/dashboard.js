import { request, shouldMock, loadMockGames } from '../api';
import { INITIAL_GAMES } from '@/data/initial-games';
import { RATING_DISPLAY } from '@/data/ratings-data';
import { PLATFORM_LIST } from '@/data/games-data';

export async function getDashboard() {
  if (!shouldMock()) {
    try {
      return await request('GET', '/dashboard');
    } catch { /* fallback to mock */ }
  }

  const games = loadMockGames() ?? INITIAL_GAMES;
  const published = games.filter((g) => g.status === 'published');
  const drafts = games.filter((g) => g.status === 'draft');

  const ratingDistribution = RATING_DISPLAY.map((r) => ({
    rating: r.rating,
    count: games.filter((g) => g.rating === r.rating).length,
  }));

  const platformDistribution = PLATFORM_LIST.map((p) => ({
    platform: p,
    count: games.filter((g) => g.platforms?.includes(p)).length,
  }));

  const recent = [...games]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return {
    stats: {
      totalGames: games.length,
      publishedCount: published.length,
      draftCount: drafts.length,
    },
    ratingDistribution,
    platformDistribution,
    recent,
  };
}
