import { z } from 'zod';

export const getUsersResponseSchema = z.array(
  z.object({
    id: z.number().int().positive(),
    name: z.string(),
    email: z.string(),
  }),
);

export type GetUsersResponse = z.infer<typeof getUsersResponseSchema>;
