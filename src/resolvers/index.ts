import {
  citySuggestions as fetchCitySuggestions,
  getWeather
} from '../services/openMeteo';

export const resolvers = {
  Query: {
    hello: () => 'Hello, world!',
    citySuggestions: async (_: any, { query }: { query: string }) => {
      return fetchCitySuggestions(query);
    },
    weather: async (_: any, { cityId }: { cityId: string }) => {
      return getWeather(cityId);
    },
    activityRanking: async (_: any, { cityId }: { cityId: string }) => {
      const weather = await getWeather(cityId);

      if (!weather) {
        return [
          { activity: 'SKIING', score: 0 },
          { activity: 'SURFING', score: 0 },
          { activity: 'INDOOR_SIGHTSEEING', score: 0 },
          { activity: 'OUTDOOR_SIGHTSEEING', score: 0 }
        ];
      }

      const temp = weather.temperature;
      const code = weather.description;

      let scores = {
        SKIING: 0,
        SURFING: 0,
        INDOOR_SIGHTSEEING: 0,
        OUTDOOR_SIGHTSEEING: 0
      };

      const codeNum = parseInt(code, 10);

      if ([71, 73, 75, 77, 85, 86].includes(codeNum) || temp < 5) {
        scores.SKIING = 1;
      } else if (temp > 24 && [0, 1, 2, 3].includes(codeNum)) {
        scores.SURFING = 1;
      } else if (
        [80, 81, 82, 95, 96, 99, 51, 53, 55, 56, 57].includes(codeNum)
      ) {
        scores.INDOOR_SIGHTSEEING = 1;
      } else {
        scores.OUTDOOR_SIGHTSEEING = 1;
      }

      return [
        { activity: 'SKIING', score: scores.SKIING },
        { activity: 'SURFING', score: scores.SURFING },
        { activity: 'INDOOR_SIGHTSEEING', score: scores.INDOOR_SIGHTSEEING },
        { activity: 'OUTDOOR_SIGHTSEEING', score: scores.OUTDOOR_SIGHTSEEING }
      ];
    }
  }
};
