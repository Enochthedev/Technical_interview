import { NextResponse } from 'next/server';
import { getJobHistory, initDatabase } from '@/lib/db';

export async function GET() {
  try {
    await initDatabase();
    const data = await getJobHistory();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching job history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch job history' },
      { status: 500 }
    );
  }
}
