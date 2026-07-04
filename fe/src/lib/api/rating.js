import { request, shouldMock } from '../api';
import { RATING_CATEGORIES, RATING_CONTENT, getRatingBadgeSrc } from '@/data/ratings-data';

export async function getRatingCategories() {
  if (!shouldMock()) {
    try {
      return await request('GET', '/rating-categories');
    } catch {}
  }

  return { data: RATING_CATEGORIES };
}

export async function getRatingDetail(id) {
  if (!shouldMock()) {
    try {
      return await request('GET', `/rating-categories/${id}`);
    } catch {}
  }

  const category = RATING_CATEGORIES.find((c) => c.id === id);
  const content = RATING_CONTENT[id];
  if (!category || !content) throw new Error('Rating category not found');

  return {
    data: {
      ...category,
      ...content,
      badgeSrc: getRatingBadgeSrc(id),
      items: content.items || [],
      icons: content.icons || [],
    },
  };
}
