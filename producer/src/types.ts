export interface City {
  name: string;
  latitude: number;
  longitude: number;
}

export interface JobPayload {
  cities: City[];
  timestamp: string;
}

export interface Config {
  redisUrl: string;
  databaseUrl: string;
}
