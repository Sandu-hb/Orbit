import type { Article } from './articleTypes';

/**
 * Keeps the first copy of each article and drops repeats.
 *
 * The API pages by offset, so when a new article is published while the user
 * scrolls, every later article moves down one place and the next page starts
 * with an article that was already shown.
 */
export function uniqueById(articles: Article[]): Article[] {
  const seen = new Set<number>();

  return articles.filter((article) => {
    if (seen.has(article.id)) return false;
    seen.add(article.id);
    return true;
  });
}
