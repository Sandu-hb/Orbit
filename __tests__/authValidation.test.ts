import { loginSchema, registerSchema, splitFullName } from '../src/features/auth/authValidation';

/** Returns the first error message for a field, or undefined if the field is valid. */
function errorFor(result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }, field: string) {
  return result.error?.issues.find((issue) => issue.path[0] === field)?.message;
}

const validRegistration = {
  fullName: 'Dhananjaya Chamod',
  email: 'chamod@example.com',
  password: 'secret123',
  confirmPassword: 'secret123',
};

describe('loginSchema', () => {
  it('accepts a username and password', () => {
    expect(loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' }).success).toBe(true);
  });

  it('rejects a username made only of spaces', () => {
    const result = loginSchema.safeParse({ username: '   ', password: 'emilyspass' });

    expect(errorFor(result, 'username')).toBe('Enter your username');
  });

  it('rejects an empty password', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: '' });

    expect(errorFor(result, 'password')).toBe('Enter your password');
  });
});

describe('registerSchema', () => {
  it('accepts a valid registration', () => {
    expect(registerSchema.safeParse(validRegistration).success).toBe(true);
  });

  it('rejects an invalid email address', () => {
    const result = registerSchema.safeParse({ ...validRegistration, email: 'not-an-email' });

    expect(errorFor(result, 'email')).toBe('Enter a valid email address');
  });

  it('rejects a password shorter than 6 characters', () => {
    const result = registerSchema.safeParse({
      ...validRegistration,
      password: '123',
      confirmPassword: '123',
    });

    expect(errorFor(result, 'password')).toBe('Use at least 6 characters');
  });

  it('shows the mismatch error on the confirm password field', () => {
    const result = registerSchema.safeParse({ ...validRegistration, confirmPassword: 'different' });

    expect(errorFor(result, 'confirmPassword')).toBe('Passwords do not match');
  });
});

describe('splitFullName', () => {
  it('uses the first word as the first name and the rest as the last name', () => {
    expect(splitFullName('  Ada   Lovelace King ')).toEqual({ firstName: 'Ada', lastName: 'Lovelace King' });
  });

  it('leaves the last name empty for a single name', () => {
    expect(splitFullName('Ada')).toEqual({ firstName: 'Ada', lastName: '' });
  });
});
