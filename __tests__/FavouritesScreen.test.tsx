import { fireEvent, screen } from '@testing-library/react-native';

import FavouritesScreen from '../src/features/favourites/screens/FavouritesScreen';
import type { TabScreenProps } from '../src/navigation/types';
import { createTestStore, makeArticle, renderWithStore } from '../test-utils/renderWithStore';

function makeProps() {
  return {
    navigation: { navigate: jest.fn() },
    route: { key: 'Favourites', name: 'Favourites' },
  } as unknown as TabScreenProps<'Favourites'>;
}

describe('FavouritesScreen', () => {
  it('shows the empty state and a way back to Home', async () => {
    const props = makeProps();
    await renderWithStore(<FavouritesScreen {...props} />);

    expect(screen.getByText('No favourites yet')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Browse articles' }));
    expect(props.navigation.navigate).toHaveBeenCalledWith('Home');
  });

  it('shows the first 4 favourites, then the rest after "Show more"', async () => {
    const saved = [1, 2, 3, 4, 5, 6].map((id) => makeArticle(id));
    await renderWithStore(<FavouritesScreen {...makeProps()} />, createTestStore(saved));

    expect(screen.getByText('6 saved articles')).toBeOnTheScreen();
    expect(screen.getByText('Article 4')).toBeOnTheScreen();
    expect(screen.queryByText('Article 5')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Show 2 more favourites' }));

    expect(screen.getByText('Article 5')).toBeOnTheScreen();
    expect(screen.getByText('Article 6')).toBeOnTheScreen();
  });

  it('removes a favourite when its heart is tapped', async () => {
    const store = createTestStore([makeArticle(1), makeArticle(2)]);
    await renderWithStore(<FavouritesScreen {...makeProps()} />, store);

    await fireEvent.press(screen.getAllByRole('button', { name: 'Remove from favourites' })[0]);

    expect(screen.getByText('1 saved article')).toBeOnTheScreen();
    expect(screen.queryByText('Article 1')).not.toBeOnTheScreen();
    expect(store.getState().favourites.items.map((item) => item.id)).toEqual([2]);
  });

  it('opens Details with only the article id', async () => {
    const props = makeProps();
    await renderWithStore(<FavouritesScreen {...props} />, createTestStore([makeArticle(7)]));

    await fireEvent.press(screen.getByRole('button', { name: 'Article 7' }));

    expect(props.navigation.navigate).toHaveBeenCalledWith('Details', { articleId: 7 });
  });
});
