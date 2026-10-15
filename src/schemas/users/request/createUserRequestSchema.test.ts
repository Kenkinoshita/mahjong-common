import { createUserRequestSchema } from '@common/schemas/users/request/createUserRequestSchema';

const validInput = { name: '木下', email: 'member@example.com', password: '12345678' };

describe('createUserRequestSchema', () => {
  it('accepts a valid request with an eight-character password', () => {
    expect(createUserRequestSchema.parse(validInput)).toEqual(validInput);
  });

  it('trims the name', () => {
    expect(createUserRequestSchema.parse({ ...validInput, name: ' 木下 ' }).name).toBe('木下');
  });

  it.each([
    { ...validInput, name: '' },
    { ...validInput, name: ' \t\n' },
    { ...validInput, name: 123 },
    { ...validInput, email: 'invalid' },
    { ...validInput, email: '' },
    { ...validInput, password: '1234567' },
    { ...validInput, password: '' },
    { ...validInput, password: 12345678 },
    { email: validInput.email, password: validInput.password },
    { name: validInput.name, password: validInput.password },
    { name: validInput.name, email: validInput.email },
    null,
  ])('rejects invalid request data: %j', (input) => {
    expect(createUserRequestSchema.safeParse(input).success).toBe(false);
  });
});
