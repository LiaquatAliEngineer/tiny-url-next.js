import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { originalUrl, alias } = await request.json();

    if (!originalUrl) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    
    const shortId = alias || Math.random().toString(36).substring(2, 8);

    return NextResponse.json({ success: true, shortId });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}