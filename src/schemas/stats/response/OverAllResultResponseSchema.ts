import z from 'zod';

const OverAllResultResponseItemSchema = z.object({
  rank: z.number(),
  name: z.string(),
  point: z.number(),
  gameCount: z.number(),
  averageRank: z.number(),
  topRate: z.number(),
  avoidLastRate: z.number(),
  rentaiRate: z.number(),
});

export const OverAllResultResponseSchema = z.array(OverAllResultResponseItemSchema);

export type OverAllResultResponse = z.infer<typeof OverAllResultResponseSchema>;
