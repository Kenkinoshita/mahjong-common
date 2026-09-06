import { LoginRequestSchema } from '@common/schemas/auth/request/LoginRequestSchema';

describe('LoginRequestSchema', () => {
  it('should parse valid login request data', () => {
    const data = {
      email: 'user@example.com',
      password: 'password',
    };

    expect(LoginRequestSchema.safeParse(data).success).toBe(true);
  });

  it('should reject an invalid email address', () => {
    const data = {
      email: 'invalid-email',
      password: 'password',
    };

    expect(LoginRequestSchema.safeParse(data).success).toBe(false);
  });

  it('should reject an empty password', () => {
    const data = {
      email: 'user@example.com',
      password: '',
    };

    expect(LoginRequestSchema.safeParse(data).success).toBe(false);
  });
});
