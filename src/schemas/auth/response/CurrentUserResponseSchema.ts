import z from 'zod';

export const CurrentUserResponseSchema = z.object({
  userId: z.number().int().positive(),
});

export type CurrentUserResponse = z.infer<typeof CurrentUserResponseSchema>;
