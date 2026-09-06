import { CurrentUserResponseSchema } from '@common/schemas/auth/response/CurrentUserResponseSchema';

describe('CurrentUserResponseSchema', () => {
  it('should parse a valid current user response', () => {
    const data = {
      userId: 1,
    };

    expect(CurrentUserResponseSchema.safeParse(data).success).toBe(true);
  });

  it('should reject a non-integer userId', () => {
    const data = {
      userId: 1.5,
    };

    expect(CurrentUserResponseSchema.safeParse(data).success).toBe(false);
  });

  it('should reject a non-positive userId', () => {
    const data = {
      userId: 0,
    };

    expect(CurrentUserResponseSchema.safeParse(data).success).toBe(false);
  });

  it('should reject a non-number userId', () => {
    const data = {
      userId: '1',
    };

    expect(CurrentUserResponseSchema.safeParse(data).success).toBe(false);
  });
});
