import { z } from 'zod';

export const createUserResponseSchema = z.object({ id: z.number().int().positive() });
export type CreateUserResponse = z.infer<typeof createUserResponseSchema>;
