import request from 'supertest';
import express from 'express';
import { ApolloServer, gql } from 'apollo-server-express';
import { typeDefs } from '../schema/typeDefs';
import { resolvers } from '../resolvers';

jest.mock('../services/openMeteo', () => ({
  citySuggestions: jest.fn(),
  getWeather: jest.fn()
}));

import { citySuggestions, getWeather } from '../services/openMeteo';

const createTestServer = async () => {
  const app = express();
  const server = new ApolloServer({ typeDefs: gql(typeDefs), resolvers });
  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });
  return app;
};

describe('GraphQL API', () => {
  let app: express.Express;

  beforeAll(async () => {
    app = await createTestServer();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('returns city suggestions', async () => {
    (citySuggestions as jest.Mock).mockResolvedValue([
      {
        id: '1',
        name: 'London',
        country: 'UK',
        latitude: 51.5074,
        longitude: -0.1278
      }
    ]);
    const res = await request(app).post('/graphql').send({
      query: `query { citySuggestions(query: "London") { id name country latitude longitude } }`
    });
    expect(res.body.data.citySuggestions).toEqual([
      {
        id: '1',
        name: 'London',
        country: 'UK',
        latitude: 51.5074,
        longitude: -0.1278
      }
    ]);
  });

  it('returns weather for a city', async () => {
    (getWeather as jest.Mock).mockResolvedValue({
      temperature: 20,
      description: '1',
      icon: null
    });
    const res = await request(app).post('/graphql').send({
      query: `query { weather(cityId: "51.5074,-0.1278") { temperature description icon } }`
    });
    expect(res.body.data.weather).toEqual({
      temperature: 20,
      description: '1',
      icon: null
    });
  });

  it('returns activity ranking for a city', async () => {
    (getWeather as jest.Mock).mockResolvedValue({
      temperature: 28,
      description: '1',
      icon: null
    });
    const res = await request(app).post('/graphql').send({
      query: `query { activityRanking(cityId: "51.5074,-0.1278") { activity score } }`
    });
    expect(res.body.data.activityRanking).toEqual([
      { activity: 'SKIING', score: 0 },
      { activity: 'SURFING', score: 1 },
      { activity: 'INDOOR_SIGHTSEEING', score: 0 },
      { activity: 'OUTDOOR_SIGHTSEEING', score: 0 }
    ]);
  });
});
