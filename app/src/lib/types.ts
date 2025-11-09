export interface City {
  name: string;
  latitude: number;
  longitude: number;
}

export interface JobPayload {
  cities: City[];
  timestamp: string;
}

export interface WeatherData {
  city: string;
  temperature: number;
  wind_speed: number;
  updated_at: string;
}

export interface JobHistoryEntry {
  id: number;
  source: string;
  created_at: string;
}
