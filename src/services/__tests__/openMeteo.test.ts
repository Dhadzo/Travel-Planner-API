import { citySuggestions, getWeather } from '../openMeteo';
import fetch from 'node-fetch';

jest.mock('node-fetch');
const { Response } = jest.requireActual('node-fetch');

const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

describe('citySuggestions', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('returns city suggestions for a valid query', async () => {
    const mockData = {
      results: [
        {
          id: 1,
          name: 'London',
          country: 'UK',
          latitude: 51.5074,
          longitude: -0.1278
        }
      ]
    };
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify(mockData), { status: 200 }) as any
    );
    const result = await citySuggestions('London');
    expect(result).toEqual([
      {
        id: '1',
        name: 'London',
        country: 'UK',
        latitude: 51.5074,
        longitude: -0.1278
      }
    ]);
  });

  it('returns empty array if no results', async () => {
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ results: [] }), { status: 200 }) as any
    );
    const result = await citySuggestions('Nowhere');
    expect(result).toEqual([]);
  });

  it('returns empty array on fetch error', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));
    const result = await citySuggestions('Error');
    expect(result).toEqual([]);
  });
});

describe('getWeather', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('returns weather for valid cityId', async () => {
    const mockData = {
      current_weather: {
        temperature: 20,
        weathercode: 1
      }
    };
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify(mockData), { status: 200 }) as any
    );
    const result = await getWeather('51.5074,-0.1278');
    expect(result).toEqual({
      temperature: 20,
      description: '1',
      icon: null
    });
  });

  it('returns null if no current_weather', async () => {
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({}), { status: 200 }) as any
    );
    const result = await getWeather('51.5074,-0.1278');
    expect(result).toBeNull();
  });

  it('returns null on fetch error', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));
    const result = await getWeather('51.5074,-0.1278');
    expect(result).toBeNull();
  });
});
