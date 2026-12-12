import reducer, { clearCredentials, setCredentials } from '../src/features/auth/authSlice';

const user = {
  id: 1,
  username: 'emilys',
  email: 'emily.johnson@x.dummyjson.com',
  firstName: 'Emily',
  lastName: 'Johnson',
};

describe('authSlice', () => {
  it('signs the user in', () => {
    const state = reducer(
      undefined,
      setCredentials({ user, accessToken: 'token-123', remember: true })
    );

    expect(state.isAuthenticated).toBe(true);
    expect(state.user?.firstName).toBe('Emily');
    expect(state.accessToken).toBe('token-123');
  });

  it('clears the whole session on logout', () => {
    const signedIn = reducer(
      undefined,
      setCredentials({ user, accessToken: 'token-123', remember: true })
    );
    const state = reducer(signedIn, clearCredentials());

    expect(state).toEqual({ user: null, accessToken: null, isAuthenticated: false });
  });
});
