import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const GEO_API =
  process.env.GEO_API || 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API =
  process.env.WEATHER_API || 'https://api.open-meteo.com/v1/forecast';

export async function citySuggestions(query: string) {
  const url = `${GEO_API}?name=${encodeURIComponent(
    query
  )}&count=5&language=en&format=json`;

  try {
    const res = await fetch(url);

    if (!res.ok) return [];

    const data = await res.json();

    if (!data.results) return [];

    return data.results.map((city: any) => ({
      id: String(city.id || `${city.latitude},${city.longitude}`),
      name: city.name,
      country: city.country,
      latitude: city.latitude,
      longitude: city.longitude
    }));
  } catch {
    return [];
  }
}

export async function getWeather(cityId: string) {
  const [lat, lon] = cityId.split(',');

  if (!lat || !lon) return null;

  const url = `${WEATHER_API}?latitude=${lat}&longitude=${lon}&current_weather=true`;

  try {
    const res = await fetch(url);

    if (!res.ok) return null;

    const data = await res.json();

    if (!data.current_weather) return null;

    return {
      temperature: data.current_weather.temperature,
      description: String(data.current_weather.weathercode),
      icon: null
    };
  } catch {
    return null;
  }
}
