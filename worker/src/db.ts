import { Pool } from 'pg';
import { WeatherRecord } from './types';

let pool: Pool;

export function initPool(databaseUrl: string): void {
  pool = new Pool({
    connectionString: databaseUrl,
  });
}

export async function upsertWeatherData(record: WeatherRecord): Promise<void> {
  const query = `
    INSERT INTO weather (city, temperature, wind_speed, updated_at)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (city)
    DO UPDATE SET
      temperature = EXCLUDED.temperature,
      wind_speed = EXCLUDED.wind_speed,
      updated_at = EXCLUDED.updated_at
  `;

  await pool.query(query, [
    record.city,
    record.temperature,
    record.wind_speed,
    record.updated_at,
  ]);
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
  }
}
