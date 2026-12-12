import { fireEvent, render, screen } from '@testing-library/react-native';

import StateMessage, { LoadingState } from '../src/components/StateMessage';

describe('StateMessage', () => {
  it('shows an error with a retry button that calls back', async () => {
    const onAction = jest.fn();
    await render(
      <StateMessage
        icon="wifi-off"
        title="Could not load articles"
        message="Check your internet connection and try again."
        actionLabel="Try again"
        onAction={onAction}
      />
    );

    expect(screen.getByText('Could not load articles')).toBeOnTheScreen();
    expect(screen.getByText('Check your internet connection and try again.')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('shows no button when there is no action', async () => {
    await render(<StateMessage icon="inbox" title="No articles yet" />);

    expect(screen.getByText('No articles yet')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).not.toBeOnTheScreen();
  });

  it('announces the loading message to screen readers', async () => {
    await render(<LoadingState message="Loading article…" />);

    expect(screen.getByRole('progressbar', { name: 'Loading article…' })).toBeOnTheScreen();
  });
});
