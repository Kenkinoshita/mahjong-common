import { loginRequestSchema } from '@common/schemas/auth/request/loginRequestSchema';

describe('loginRequestSchema', () => {
  it('should parse valid login request data', () => {
    const data = {
      email: 'user@example.com',
      password: 'password',
    };

    expect(loginRequestSchema.safeParse(data).success).toBe(true);
  });

  it('should reject an invalid email address', () => {
    const data = {
      email: 'invalid-email',
      password: 'password',
    };

    expect(loginRequestSchema.safeParse(data).success).toBe(false);
  });

  it('should reject an empty password', () => {
    const data = {
      email: 'user@example.com',
      password: '',
    };

    expect(loginRequestSchema.safeParse(data).success).toBe(false);
  });
});
