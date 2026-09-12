import z from 'zod';

const overAllResultResponseItemSchema = z.object({
  rank: z.number(),
  name: z.string(),
  point: z.number(),
  gameCount: z.number(),
  averageRank: z.number(),
  topRate: z.number(),
  avoidLastRate: z.number(),
  rentaiRate: z.number(),
});

export const overAllResultResponseSchema = z.array(overAllResultResponseItemSchema);

export type OverAllResultResponse = z.infer<typeof overAllResultResponseSchema>;
