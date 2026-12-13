import {
  loginSchema,
  registerSchema,
} from '../src/features/auth/validation/authSchemas';

describe('authSchemas', () => {
  describe('loginSchema', () => {
    it('accepts valid login credentials', () => {
      const result = loginSchema.safeParse({
        username: 'emilys',
        password: 'emilyspass',
      });
      expect(result.success).toBe(true);
    });

    it('rejects short username and password with clear error messages', () => {
      const result = loginSchema.safeParse({
        username: 'ab',
        password: '123',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const messages = result.error.issues.map(issue => issue.message);
        expect(messages).toContain('Username must be at least 3 characters');
        expect(messages).toContain('Password must be at least 6 characters');
      }
    });
  });

  describe('registerSchema', () => {
    it('accepts valid registration input', () => {
      const result = registerSchema.safeParse({
        firstName: 'Ada',
        lastName: 'Lovelace',
        username: 'ada_astro',
        email: 'ada@astrolink.space',
        password: 'orbitPassword1',
        confirmPassword: 'orbitPassword1',
      });
      expect(result.success).toBe(true);
    });

    it('rejects mismatched passwords and invalid email', () => {
      const result = registerSchema.safeParse({
        firstName: 'Ada',
        lastName: 'Lovelace',
        username: 'ada_astro',
        email: 'not-an-email',
        password: 'orbitPassword1',
        confirmPassword: 'differentPassword',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const messages = result.error.issues.map(issue => issue.message);
        expect(messages).toContain('Please enter a valid email address');
        expect(messages).toContain('Passwords do not match');
      }
    });
  });
});
