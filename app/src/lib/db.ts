import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function initDatabase() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS weather (
        city VARCHAR(100) PRIMARY KEY,
        temperature DECIMAL(5, 2),
        wind_speed DECIMAL(5, 2),
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS job_history (
        id SERIAL PRIMARY KEY,
        source VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  } finally {
    client.release();
  }
}

export async function getWeatherData() {
  const result = await pool.query(
    'SELECT city, temperature, wind_speed, updated_at FROM weather ORDER BY city'
  );
  return result.rows;
}

export async function getJobHistory() {
  const result = await pool.query(
    'SELECT id, source, created_at FROM job_history ORDER BY created_at DESC LIMIT 20'
  );
  return result.rows;
}

export async function addJobHistory(source: string) {
  await pool.query(
    'INSERT INTO job_history (source) VALUES ($1)',
    [source]
  );
}

export default pool;
