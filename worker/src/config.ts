import { Config } from './types';

export function getConfig(): Config {
  const redisUrl = process.env.REDIS_URL;
  const databaseUrl = process.env.DATABASE_URL;

  if (!redisUrl) {
    throw new Error('REDIS_URL environment variable is required');
  }

  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is required');
  }

  return {
    redisUrl,
    databaseUrl,
  };
}
