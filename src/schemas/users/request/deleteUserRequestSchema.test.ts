import { deleteUserRequestSchema } from '@common/schemas/users/request/deleteUserRequestSchema';

describe('deleteUserRequestSchema', () => {
  it.each([1, 42, Number.MAX_SAFE_INTEGER])('accepts a positive integer ID: %s', (id) => {
    expect(deleteUserRequestSchema.parse({ id })).toEqual({ id });
  });

  it.each([
    { id: 0 },
    { id: -1 },
    { id: 1.5 },
    { id: Number.MAX_SAFE_INTEGER + 1 },
    { id: NaN },
    { id: Infinity },
    { id: '42' },
    { id: '' },
    { id: true },
    { id: null },
    {},
    null,
    undefined,
  ])('rejects invalid request data: %j', (input) => {
    expect(deleteUserRequestSchema.safeParse(input).success).toBe(false);
  });
});
