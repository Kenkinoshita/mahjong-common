import { currentUserResponseSchema } from '@common/schemas/auth/response/currentUserResponseSchema';

describe('currentUserResponseSchema', () => {
  it('should parse a valid current user response', () => {
    const data = {
      userId: 1,
    };

    expect(currentUserResponseSchema.safeParse(data).success).toBe(true);
  });

  it('should reject a non-integer userId', () => {
    const data = {
      userId: 1.5,
    };

    expect(currentUserResponseSchema.safeParse(data).success).toBe(false);
  });

  it('should reject a non-positive userId', () => {
    const data = {
      userId: 0,
    };

    expect(currentUserResponseSchema.safeParse(data).success).toBe(false);
  });

  it('should reject a non-number userId', () => {
    const data = {
      userId: '1',
    };

    expect(currentUserResponseSchema.safeParse(data).success).toBe(false);
  });
});
