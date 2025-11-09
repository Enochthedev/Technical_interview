import { createClient } from 'redis';
import { getConfig } from './config';
import { initPool, upsertWeatherData, closePool } from './db';
import { fetchWeatherForCity } from './weather';
import { JobPayload } from './types';

async function main() {
  const config = getConfig();
  
  console.log('Starting weather worker...');
  
  initPool(config.databaseUrl);
  
  const redis = createClient({
    url: config.redisUrl,
  });

  redis.on('error', (err) => console.error('Redis Client Error:', err));

  await redis.connect();
  console.log('Connected to Redis');

  console.log('Waiting for jobs...');

  while (true) {
    try {
      const result = await redis.brPop('weather:jobs', 0);

      if (result) {
        const jobData = JSON.parse(result.element) as JobPayload;
        console.log(`Processing job from ${jobData.timestamp}`);

        for (const city of jobData.cities) {
          try {
            const weatherData = await fetchWeatherForCity(city);
            await upsertWeatherData(weatherData);
            console.log(`✓ Updated weather for ${city.name}: ${weatherData.temperature}°C, ${weatherData.wind_speed} km/h`);
          } catch (error) {
            console.error(`✗ Error processing ${city.name}:`, error);
          }
        }

        console.log('Job completed\n');
      }
    } catch (error) {
      console.error('Error processing job:', error);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

process.on('SIGINT', async () => {
  console.log('\nShutting down worker...');
  await closePool();
  process.exit(0);
});

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
