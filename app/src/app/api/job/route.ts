import { NextResponse } from 'next/server';
import { getRedisClient } from '@/lib/redis';
import { STANDARD_CITIES } from '@/lib/cities';
import { JobPayload } from '@/lib/types';
import { addJobHistory, initDatabase } from '@/lib/db';

export async function POST() {
  try {
    await initDatabase();
    
    const redis = await getRedisClient();
    
    const job: JobPayload = {
      cities: STANDARD_CITIES,
      timestamp: new Date().toISOString(),
    };
    
    await redis.lPush('weather:jobs', JSON.stringify(job));
    await addJobHistory('manual');
    
    return NextResponse.json({ success: true, message: 'Job enqueued' });
  } catch (error) {
    console.error('Error enqueueing job:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to enqueue job' },
      { status: 500 }
    );
  }
}
