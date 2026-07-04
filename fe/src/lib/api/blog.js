import { request, shouldMock } from '../api';
import { BLOG_POSTS } from '@/data/home-data';

export async function getBlogPosts() {
  if (!shouldMock()) {
    try {
      return await request('GET', '/blog');
    } catch {}
  }

  return { data: BLOG_POSTS };
}
