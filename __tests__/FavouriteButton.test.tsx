import { fireEvent, render, screen } from '@testing-library/react-native';

import FavouriteButton from '../src/features/favourites/components/FavouriteButton';

describe('FavouriteButton', () => {
  it('offers to save an article that is not saved yet', async () => {
    const onPress = jest.fn();
    await render(<FavouriteButton isFavourite={false} onPress={onPress} />);

    const button = screen.getByRole('button', { name: 'Add to favourites' });
    expect(button).not.toBeSelected();

    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows a saved article as selected and offers to remove it', async () => {
    await render(<FavouriteButton isFavourite onPress={jest.fn()} />);

    const button = screen.getByRole('button', { name: 'Remove from favourites' });
    expect(button).toBeSelected();
  });

  it('updates when the saved state changes somewhere else in the app', async () => {
    const { rerender } = await render(<FavouriteButton isFavourite={false} onPress={jest.fn()} />);

    await rerender(<FavouriteButton isFavourite onPress={jest.fn()} />);

    expect(screen.getByRole('button', { name: 'Remove from favourites' })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Add to favourites' })).not.toBeOnTheScreen();
  });
});
