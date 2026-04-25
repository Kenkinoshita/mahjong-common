import { OverAllResultResponseSchema } from '@common/schemas/stats/response/OverAllResultResponseSchema';

describe('OverAllResultResponseSchema', () => {
  it('should parse valid data', () => {
    const data = [
      {
        rank: 1,
        name: 'Player1',
        point: 100,
        gameCount: 10,
        averageRank: 1.5,
        topRate: 0.5,
        avoidLastRate: 0.8,
        rentaiRate: 0.3,
      },
    ];
    expect(() => OverAllResultResponseSchema.parse(data)).not.toThrow();
  });

  it('should throw an error for invalid data', () => {
    const data = [
      {
        rank: '1', // Invalid type
        name: 'Player1',
        point: 100,
        gameCount: 10,
        averageRank: 1.5,
        topRate: 0.5,
        avoidLastRate: 0.8,
        rentaiRate: 0.3,
      },
    ];
    expect(() => OverAllResultResponseSchema.parse(data)).toThrow();
  });
});
