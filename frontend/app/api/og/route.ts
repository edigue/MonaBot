import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get('state') || 'default';

  // For now, redirect to a placeholder image
  // Later you can generate dynamic images with @vercel/og
  const images: Record<string, string> = {
    default: 'https://i.imgur.com/2vqkM5o.png',
    dca: 'https://i.imgur.com/2vqkM5o.png',
    stats: 'https://i.imgur.com/2vqkM5o.png',
    ai: 'https://i.imgur.com/2vqkM5o.png',
    delegation: 'https://i.imgur.com/2vqkM5o.png',
  };

  return NextResponse.redirect(images[state] || images.default);
}