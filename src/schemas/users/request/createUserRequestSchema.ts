import { z } from 'zod';

export const createUserRequestSchema = z.object({
  name: z.string().trim().min(1, '名前を入力してください。'),
  email: z.email('メールアドレスの形式が正しくありません。'),
  password: z.string().min(8, 'パスワードは8文字以上で入力してください。'),
});

export type CreateUserRequest = z.infer<typeof createUserRequestSchema>;
