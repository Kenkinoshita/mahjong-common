import { z } from 'zod';

export const deleteUserRequestSchema = z.object({
  id: z.number().int().positive('ユーザーIDは正の整数で指定してください。'),
});

export type DeleteUserRequest = z.infer<typeof deleteUserRequestSchema>;
