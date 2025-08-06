import { resolvers } from '../index';

jest.mock('../../services/openMeteo', () => ({
  getWeather: jest.fn()
}));

import { getWeather } from '../../services/openMeteo';

const activityRanking = resolvers.Query.activityRanking;

describe('activityRanking', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('ranks skiing highest for cold, snowy weather', async () => {
    (getWeather as jest.Mock).mockResolvedValue({
      temperature: -2,
      description: '71', // snow
      icon: null
    });
    const result = await activityRanking(null, { cityId: 'lat,lon' });
    expect(result).toEqual([
      { activity: 'SKIING', score: 1 },
      { activity: 'SURFING', score: 0 },
      { activity: 'INDOOR_SIGHTSEEING', score: 0 },
      { activity: 'OUTDOOR_SIGHTSEEING', score: 0 }
    ]);
  });

  it('ranks surfing highest for hot, clear weather', async () => {
    (getWeather as jest.Mock).mockResolvedValue({
      temperature: 28,
      description: '1', // clear
      icon: null
    });
    const result = await activityRanking(null, { cityId: 'lat,lon' });
    expect(result).toEqual([
      { activity: 'SKIING', score: 0 },
      { activity: 'SURFING', score: 1 },
      { activity: 'INDOOR_SIGHTSEEING', score: 0 },
      { activity: 'OUTDOOR_SIGHTSEEING', score: 0 }
    ]);
  });

  it('ranks indoor sightseeing highest for rainy weather', async () => {
    (getWeather as jest.Mock).mockResolvedValue({
      temperature: 18,
      description: '80', // rain showers
      icon: null
    });
    const result = await activityRanking(null, { cityId: 'lat,lon' });
    expect(result).toEqual([
      { activity: 'SKIING', score: 0 },
      { activity: 'SURFING', score: 0 },
      { activity: 'INDOOR_SIGHTSEEING', score: 1 },
      { activity: 'OUTDOOR_SIGHTSEEING', score: 0 }
    ]);
  });

  it('ranks outdoor sightseeing highest for mild, clear weather', async () => {
    (getWeather as jest.Mock).mockResolvedValue({
      temperature: 20,
      description: '0', // clear
      icon: null
    });
    const result = await activityRanking(null, { cityId: 'lat,lon' });
    expect(result).toEqual([
      { activity: 'SKIING', score: 0 },
      { activity: 'SURFING', score: 0 },
      { activity: 'INDOOR_SIGHTSEEING', score: 0 },
      { activity: 'OUTDOOR_SIGHTSEEING', score: 1 }
    ]);
  });

  it('returns all zero scores if weather is unavailable', async () => {
    (getWeather as jest.Mock).mockResolvedValue(null);
    const result = await activityRanking(null, { cityId: 'lat,lon' });
    expect(result).toEqual([
      { activity: 'SKIING', score: 0 },
      { activity: 'SURFING', score: 0 },
      { activity: 'INDOOR_SIGHTSEEING', score: 0 },
      { activity: 'OUTDOOR_SIGHTSEEING', score: 0 }
    ]);
  });
});
