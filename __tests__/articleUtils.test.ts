import type { Article } from '../src/features/articles/articleTypes';
import { uniqueById } from '../src/features/articles/articleUtils';
import { timeAgo } from '../src/features/articles/formatDate';

function makeArticle(id: number, title = `Article ${id}`): Article {
  return {
    id,
    title,
    url: `https://example.com/${id}`,
    image_url: '',
    news_site: 'SpaceNews',
    summary: 'Summary',
    published_at: '2026-12-10T10:00:00Z',
    updated_at: '2026-12-10T10:00:00Z',
  };
}

describe('uniqueById (infinite scroll pages)', () => {
  it('drops an article that appears again on the next page', () => {
    // A new article was published between page loads, so article 3 moved onto page 2.
    const page1 = [makeArticle(1), makeArticle(2), makeArticle(3)];
    const page2 = [makeArticle(3), makeArticle(4), makeArticle(5)];

    expect(uniqueById([...page1, ...page2]).map((article) => article.id)).toEqual([1, 2, 3, 4, 5]);
  });

  it('keeps the first copy of a repeated article', () => {
    const result = uniqueById([makeArticle(7, 'First'), makeArticle(7, 'Second')]);

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('First');
  });

  it('returns an empty list for no articles', () => {
    expect(uniqueById([])).toEqual([]);
  });
});

describe('timeAgo', () => {
  const now = Date.parse('2026-12-12T12:00:00Z');

  it('shows minutes for the last hour', () => {
    expect(timeAgo('2026-12-12T11:45:00Z', now)).toBe('15m ago');
  });

  it('shows hours for the last day', () => {
    expect(timeAgo('2026-12-12T09:00:00Z', now)).toBe('3h ago');
  });

  it('shows days after that', () => {
    expect(timeAgo('2026-12-10T12:00:00Z', now)).toBe('2d ago');
  });
});
