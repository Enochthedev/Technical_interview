export interface City {
  name: string;
  latitude: number;
  longitude: number;
}

export interface JobPayload {
  cities: City[];
  timestamp: string;
}

export interface WeatherApiResponse {
  current_weather: {
    temperature: number;
    windspeed: number;
    time: string;
  };
}

export interface WeatherRecord {
  city: string;
  temperature: number;
  wind_speed: number;
  updated_at: Date;
}

export interface Config {
  redisUrl: string;
  databaseUrl: string;
}
