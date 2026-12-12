import { clearCredentials, setCredentials } from '../src/features/auth/authSlice';
import { secureStorage } from '../src/services/secureStorage';
import { createTestStore } from '../test-utils/renderWithStore';

jest.mock('../src/services/secureStorage', () => ({
  secureStorage: {
    saveToken: jest.fn(() => Promise.resolve()),
    getToken: jest.fn(() => Promise.resolve(null)),
    deleteToken: jest.fn(() => Promise.resolve()),
  },
}));

const user = {
  id: 1,
  username: 'emilys',
  email: 'emily.johnson@x.dummyjson.com',
  firstName: 'Emily',
  lastName: 'Johnson',
};

beforeEach(() => jest.clearAllMocks());

describe('authListener', () => {
  it('saves the token when "Remember me" is on', () => {
    createTestStore().dispatch(setCredentials({ user, accessToken: 'token-123', remember: true }));

    expect(secureStorage.saveToken).toHaveBeenCalledWith('token-123');
    expect(secureStorage.deleteToken).not.toHaveBeenCalled();
  });

  it('removes any old token when "Remember me" is off', () => {
    createTestStore().dispatch(setCredentials({ user, accessToken: 'token-123', remember: false }));

    expect(secureStorage.saveToken).not.toHaveBeenCalled();
    expect(secureStorage.deleteToken).toHaveBeenCalledTimes(1);
  });

  it('deletes the saved token on logout', () => {
    createTestStore().dispatch(clearCredentials());

    expect(secureStorage.deleteToken).toHaveBeenCalledTimes(1);
  });
});
