import { fireEvent, render, screen } from '@testing-library/react-native';

import ArticleCard from '../src/features/articles/components/ArticleCard';
import { makeArticle } from '../test-utils/renderWithStore';

const article = makeArticle(42, { title: 'Webb spots a new exoplanet', news_site: 'ESA' });

describe('ArticleCard', () => {
  it('shows the title and news source', async () => {
    await render(
      <ArticleCard article={article} isFavourite={false} onOpen={jest.fn()} onToggleFavourite={jest.fn()} />
    );

    expect(screen.getByText('Webb spots a new exoplanet')).toBeOnTheScreen();
    expect(screen.getByText('ESA')).toBeOnTheScreen();
  });

  it('opens the article by its id when the card is tapped', async () => {
    const onOpen = jest.fn();
    await render(
      <ArticleCard article={article} isFavourite={false} onOpen={onOpen} onToggleFavourite={jest.fn()} />
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Webb spots a new exoplanet' }));

    expect(onOpen).toHaveBeenCalledWith(42);
  });

  it('saves the article from the heart without opening it', async () => {
    const onOpen = jest.fn();
    const onToggleFavourite = jest.fn();
    await render(
      <ArticleCard
        article={article}
        isFavourite={false}
        onOpen={onOpen}
        onToggleFavourite={onToggleFavourite}
      />
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Add to favourites' }));

    expect(onToggleFavourite).toHaveBeenCalledWith(article);
    expect(onOpen).not.toHaveBeenCalled();
  });
});
