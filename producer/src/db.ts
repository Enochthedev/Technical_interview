import { Pool } from 'pg';

let pool: Pool | null = null;

export function initPool(databaseUrl: string): void {
  if (databaseUrl) {
    pool = new Pool({
      connectionString: databaseUrl,
    });
  }
}

export async function addJobHistory(source: string): Promise<void> {
  if (!pool) return;
  
  try {
    await pool.query(
      'INSERT INTO job_history (source) VALUES ($1)',
      [source]
    );
  } catch (error) {
    console.error('Error adding job history:', error);
  }
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
  }
}
