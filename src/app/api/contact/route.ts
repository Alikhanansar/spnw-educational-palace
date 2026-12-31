import { NextResponse } from 'next/server';

const BACKEND_API_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

const CONTACT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const CONTACT_MAX_REQUESTS = 15;
const MAX_TRACKED_CLIENTS = 5000;

const clientHits = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const parts = forwardedFor
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      // Use the rightmost entry appended by the reverse proxy to reduce header spoofing
      return parts[parts.length - 1];
    }
  }

  return 'local';
}

function pruneClientHits(now: number): void {
  const cutoff = now - CONTACT_WINDOW_MS;
  for (const [key, timestamps] of clientHits.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      clientHits.delete(key);
    } else if (active.length !== timestamps.length) {
      clientHits.set(key, active);
    }
  }

  while (clientHits.size >= MAX_TRACKED_CLIENTS) {
    const oldestKey = clientHits.keys().next().value;
    if (oldestKey === undefined) break;
    clientHits.delete(oldestKey);
  }
}

function checkContactRateLimit(request: Request): {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  if (clientHits.size >= 1000) {
    pruneClientHits(now);
  }

  const key = getClientKey(request);
  const cutoff = now - CONTACT_WINDOW_MS;
  const recent = (clientHits.get(key) || []).filter((ts) => ts > cutoff);

  if (recent.length >= CONTACT_MAX_REQUESTS) {
    const oldestInWindow = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + CONTACT_WINDOW_MS - now) / 1000)
    );
    clientHits.set(key, recent);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  recent.push(now);
  clientHits.set(key, recent);
  return {
    allowed: true,
    remaining: Math.max(0, CONTACT_MAX_REQUESTS - recent.length),
    retryAfterSeconds: 0,
  };
}

export async function POST(request: Request) {
  const rateLimit = checkContactRateLimit(request);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error:
          'Too many enquiry submissions. Please wait a few minutes or contact us via WhatsApp.',
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(rateLimit.retryAfterSeconds),
          'X-RateLimit-Limit': String(CONTACT_MAX_REQUESTS),
          'X-RateLimit-Remaining': '0',
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  try {
    const body = await request.json();
    const response = await fetch(`${BACKEND_API_URL}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: body?.name,
        email: body?.email,
        phone: body?.phone,
        contact: body?.contact || body?.phone || body?.email,
        subject: body?.subject || 'General Academy Inquiry',
        interest: body?.interest || 'general',
        course: body?.course,
        shift: body?.shift,
        message: body?.message,
        source: body?.source || 'contact',
      }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          error: data?.message || 'Unable to submit inquiry to backend database.',
        },
        { status: response.status }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: data?.message || 'Your inquiry has been stored successfully.',
        inquiryId: data?.data?.enquiry?._id,
        directWhatsAppUrl: data?.data?.directWhatsAppUrl,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Backend database service is currently unreachable. Please try again later.',
      },
      { status: 503 }
    );
  }
}
