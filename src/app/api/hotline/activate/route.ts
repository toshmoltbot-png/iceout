import { NextRequest, NextResponse } from 'next/server';
import Airtable from 'airtable';
import { getEnv } from '@/lib/env';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const env = getEnv();
    
    if (!env.AIRTABLE_API_KEY || !env.AIRTABLE_BASE_ID) {
      return NextResponse.json({ error: 'Airtable credentials missing' }, { status: 500 });
    }

    const base = new Airtable({ apiKey: env.AIRTABLE_API_KEY }).base(env.AIRTABLE_BASE_ID);
    const table = base(process.env.INCIDENTS_TABLE_NAME || 'Sightings');

    // Create Sighting record
    const created = await table.create([
      {
        fields: {
          licensePlate: body.plate || '',
          agents: body.agents ? parseInt(body.agents) : null,
          description: body.description || '',
          latitude: body.coords?.lat || null,
          longitude: body.coords?.lng || null,
          status: 'reported',
          timestamp: new Date().toISOString()
        },
      },
    ]);

    return NextResponse.json({ success: true, id: created[0].id });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Server Error' }, { status: 500 });
  }
}
