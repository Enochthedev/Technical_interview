import { NextResponse } from 'next/server';
import { getWeatherData, initDatabase } from '@/lib/db';

export async function GET() {
  try {
    await initDatabase();
    const data = await getWeatherData();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weather data' },
      { status: 500 }
    );
  }
}
