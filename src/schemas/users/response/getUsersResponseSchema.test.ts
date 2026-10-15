import { getUsersResponseSchema } from '@common/schemas/users/response/getUsersResponseSchema';

const user = { id: 1, name: '木下', email: 'member@example.com' };

describe('getUsersResponseSchema', () => {
  it('accepts a user list', () => {
    expect(getUsersResponseSchema.parse([user])).toEqual([user]);
  });

  it('accepts an empty list', () => {
    expect(getUsersResponseSchema.parse([])).toEqual([]);
  });

  it.each([
    [{ ...user, id: 0 }],
    [{ ...user, id: -1 }],
    [{ ...user, id: 1.5 }],
    [{ ...user, id: '1' }],
    [{ ...user, name: null }],
    [{ ...user, email: 123 }],
    [{ id: 1, name: user.name }],
    [user, { ...user, id: 0 }],
    user,
    null,
  ])('rejects invalid user lists: %j', (input) => {
    expect(getUsersResponseSchema.safeParse(input).success).toBe(false);
  });
});
