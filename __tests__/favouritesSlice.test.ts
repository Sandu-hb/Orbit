import type { Article } from '../src/features/articles/articleTypes';
import reducer, {
  removeFavourite,
  selectIsFavourite,
  setFavourites,
  toggleFavourite,
  type FavouritesState,
} from '../src/features/favourites/favouritesSlice';

function makeArticle(id: number): Article {
  return {
    id,
    title: `Article ${id}`,
    url: `https://example.com/${id}`,
    image_url: '',
    news_site: 'NASA',
    summary: 'Summary',
    published_at: '2026-12-10T10:00:00Z',
    updated_at: '2026-12-10T10:00:00Z',
  };
}

const empty: FavouritesState = { items: [] };

describe('favouritesSlice', () => {
  it('adds an article that is not saved yet, newest first', () => {
    let state = reducer(empty, toggleFavourite(makeArticle(1)));
    state = reducer(state, toggleFavourite(makeArticle(2)));

    expect(state.items.map((item) => item.id)).toEqual([2, 1]);
  });

  it('removes an article when it is toggled a second time', () => {
    let state = reducer(empty, toggleFavourite(makeArticle(1)));
    state = reducer(state, toggleFavourite(makeArticle(1)));

    expect(state.items).toHaveLength(0);
  });

  it('removes an article by id', () => {
    const state = reducer({ items: [makeArticle(1), makeArticle(2)] }, removeFavourite(1));

    expect(state.items.map((item) => item.id)).toEqual([2]);
  });

  it('replaces the list with the favourites loaded from storage', () => {
    const state = reducer({ items: [makeArticle(9)] }, setFavourites([makeArticle(3)]));

    expect(state.items.map((item) => item.id)).toEqual([3]);
  });

  it('tells whether an article is saved', () => {
    const state = { favourites: { items: [makeArticle(5)] } };

    expect(selectIsFavourite(state, 5)).toBe(true);
    expect(selectIsFavourite(state, 6)).toBe(false);
  });
});
