import z from 'zod';

export const currentUserResponseSchema = z.object({
  userId: z.number().int().positive(),
});

export type CurrentUserResponse = z.infer<typeof currentUserResponseSchema>;
