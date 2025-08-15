import { NextRequest, NextResponse } from 'next/server';

// In a real application, this would use a more robust store like Redis.
// For demonstration, we use a simple in-memory map.
const requestCounts = new Map<string, { count: number; lastReset: number }>();

const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10); // Default 1 minute
const RATE_LIMIT_MAX = parseInt(process.env.RATE_LIMIT_MAX || '60', 10); // Default 60 requests

export function rateLimiterMiddleware(req: NextRequest) {
  const ip = req.ip || '127.0.0.1'; // Fallback for local development
  const now = Date.now();

  let entry = requestCounts.get(ip);

  if (!entry || (now - entry.lastReset) > RATE_LIMIT_WINDOW_MS) {
    // Reset count if window expired or new entry
    entry = { count: 1, lastReset: now };
    requestCounts.set(ip, entry);
  } else {
    entry.count++;
    requestCounts.set(ip, entry);
  }

  if (entry.count > RATE_LIMIT_MAX) {
    return NextResponse.json(
      { error: { message: 'Too Many Requests', code: 'TOO_MANY_REQUESTS' } },
      { status: 429 }
    );
  }

  return NextResponse.next();
}


