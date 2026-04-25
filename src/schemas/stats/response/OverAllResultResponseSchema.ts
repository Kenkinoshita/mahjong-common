import z from 'zod';

export const OverAllResultResponseSchema = z.array(
  z.object({
    rank: z.number(),
    name: z.string(),
    point: z.number(),
    gameCount: z.number(),
    averageRank: z.number(),
    topRate: z.number(),
    avoidLastRate: z.number(),
    rentaiRate: z.number(),
  }),
);

export type OverAllResultResponse = z.infer<typeof OverAllResultResponseSchema>;
