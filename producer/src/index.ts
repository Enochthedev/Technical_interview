import { createClient } from 'redis';
import { getConfig } from './config';
import { STANDARD_CITIES } from './cities';
import { JobPayload } from './types';
import { initPool, addJobHistory, closePool } from './db';

async function main() {
  const config = getConfig();
  
  console.log('Starting weather producer...');
  
  if (config.databaseUrl) {
    initPool(config.databaseUrl);
  }
  
  const redis = createClient({
    url: config.redisUrl,
  });

  redis.on('error', (err) => console.error('Redis Client Error:', err));

  await redis.connect();
  console.log('Connected to Redis');

  const enqueueJob = async () => {
    try {
      const job: JobPayload = {
        cities: STANDARD_CITIES,
        timestamp: new Date().toISOString(),
      };

      await redis.lPush('weather:jobs', JSON.stringify(job));
      await addJobHistory('scheduler');
      console.log(`[${new Date().toISOString()}] Job enqueued for ${STANDARD_CITIES.length} cities`);
    } catch (error) {
      console.error('Error enqueueing job:', error);
    }
  };

  // Enqueue immediately on startup
  await enqueueJob();

  // Then enqueue every 60 seconds
  setInterval(enqueueJob, 60000);

  console.log('Producer running - enqueueing jobs every 60 seconds\n');
}

process.on('SIGINT', async () => {
  console.log('\nShutting down producer...');
  await closePool();
  process.exit(0);
});

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
