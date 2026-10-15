import { createUserResponseSchema } from '@common/schemas/users/response/createUserResponseSchema';

describe('createUserResponseSchema', () => {
  it('accepts a positive integer ID', () => {
    expect(createUserResponseSchema.parse({ id: 1 })).toEqual({ id: 1 });
  });

  it.each([{ id: 0 }, { id: -1 }, { id: 1.5 }, { id: '1' }, { id: null }, {}, null])(
    'rejects invalid response data: %j',
    (input) => {
      expect(createUserResponseSchema.safeParse(input).success).toBe(false);
    },
  );
});
