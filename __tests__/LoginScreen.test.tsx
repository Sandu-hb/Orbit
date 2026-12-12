import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import LoginScreen from '../src/features/auth/screens/LoginScreen';
import type { LoginScreenProps } from '../src/navigation/types';
import { secureStorage } from '../src/services/secureStorage';
import { renderWithStore } from '../test-utils/renderWithStore';

jest.mock('../src/services/secureStorage', () => ({
  secureStorage: {
    saveToken: jest.fn(() => Promise.resolve()),
    getToken: jest.fn(() => Promise.resolve(null)),
    deleteToken: jest.fn(() => Promise.resolve()),
  },
}));

const props = {
  navigation: { navigate: jest.fn() },
  route: { key: 'Login', name: 'Login' },
} as unknown as LoginScreenProps;

const fetchMock = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  globalThis.fetch = fetchMock;
});

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('LoginScreen', () => {
  it('shows an error under each empty field and does not call the server', async () => {
    await renderWithStore(<LoginScreen {...props} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByText('Enter your username')).toBeOnTheScreen();
    expect(screen.getByText('Enter your password')).toBeOnTheScreen();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('signs in, saves the token securely and stores the user', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({
        id: 1,
        username: 'emilys',
        email: 'emily.johnson@x.dummyjson.com',
        firstName: 'Emily',
        lastName: 'Johnson',
        image: '',
        accessToken: 'token-123',
        refreshToken: 'refresh-123',
      })
    );
    const { store } = await renderWithStore(<LoginScreen {...props} />);

    await fireEvent.changeText(screen.getByLabelText('Username'), 'emilys');
    await fireEvent.changeText(screen.getByLabelText('Password'), 'emilyspass');
    await fireEvent.press(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => expect(store.getState().auth.isAuthenticated).toBe(true));
    expect(store.getState().auth.user?.firstName).toBe('Emily');
    expect(secureStorage.saveToken).toHaveBeenCalledWith('token-123');
  });

  it('shows the server message when the login is rejected', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Invalid credentials' }, 400));
    const { store } = await renderWithStore(<LoginScreen {...props} />);

    await fireEvent.changeText(screen.getByLabelText('Username'), 'emilys');
    await fireEvent.changeText(screen.getByLabelText('Password'), 'wrong');
    await fireEvent.press(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByText('Invalid credentials')).toBeOnTheScreen();
    expect(store.getState().auth.isAuthenticated).toBe(false);
    expect(secureStorage.saveToken).not.toHaveBeenCalled();
  });

  it('opens the registration screen', async () => {
    await renderWithStore(<LoginScreen {...props} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Register' }));

    expect(props.navigation.navigate).toHaveBeenCalledWith('Register');
  });
});
