import { City, WeatherApiResponse, WeatherRecord } from './types';

export async function fetchWeatherForCity(city: City): Promise<WeatherRecord> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`;

  console.log(`Fetching weather for ${city.name}...`);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch weather for ${city.name}: ${response.statusText}`);
  }

  const data = (await response.json()) as WeatherApiResponse;

  return {
    city: city.name,
    temperature: data.current_weather.temperature,
    wind_speed: data.current_weather.windspeed,
    updated_at: new Date(data.current_weather.time),
  };
}
