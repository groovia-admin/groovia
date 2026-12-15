import { NextRequest, NextResponse } from 'next/server';

const MAX_FIELD_LENGTH = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormKind = 'contact' | 'deletion' | 'newsletter';

function isText(value: unknown, maxLength = MAX_FIELD_LENGTH): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > 10_000) {
    return NextResponse.json({ success: false }, { status: 413 });
  }
  if (!sameOrigin(request)) {
    return NextResponse.json({ success: false }, { status: 403 });
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  if (typeof input.website === 'string' && input.website.trim()) {
    return NextResponse.json({ success: true });
  }

  const kind = input.kind as FormKind;
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const payload = new URLSearchParams({
    access_key: process.env.WEB3FORMS_ACCESS_KEY || '',
    email,
  });

  if (kind === 'newsletter') {
    payload.set('subject', 'New Newsletter Subscription — Groovia');
    payload.set('from_name', 'Groovia Newsletter');
    payload.set('message', `New newsletter subscription request from: ${email}`);
  } else if (kind === 'contact') {
    if (!isText(input.name, 120) || !isText(input.phone, 40) || !isText(input.business_type, 120)) {
      return NextResponse.json({ success: false }, { status: 400 });
    }
    const message = input.message === undefined ? '' : input.message;
    if (typeof message !== 'string' || message.length > 2000) {
      return NextResponse.json({ success: false }, { status: 400 });
    }
    payload.set('name', input.name.trim());
    payload.set('phone', input.phone.trim());
    payload.set('business_type', input.business_type.trim());
    payload.set('message', message.trim());
    payload.set('subject', 'New Contact Form Submission — Groovia');
    payload.set('from_name', 'Groovia Website');
  } else if (kind === 'deletion') {
    if (!isText(input.name, 120) || !isText(input.phone, 40) ||
      !isText(input.user_type, 80) || !isText(input.request_type, 120)) {
      return NextResponse.json({ success: false }, { status: 400 });
    }
    payload.set('name', input.name.trim());
    payload.set('phone', input.phone.trim());
    payload.set('user_type', input.user_type.trim());
    payload.set('request_type', input.request_type.trim());
    payload.set('message', typeof input.message === 'string' ? input.message.slice(0, MAX_FIELD_LENGTH) : '');
    payload.set('business_name', typeof input.business_name === 'string' ? input.business_name.slice(0, 160) : '');
    payload.set('reason', typeof input.reason === 'string' ? input.reason.slice(0, MAX_FIELD_LENGTH) : '');
    payload.set('subject', 'New Data Deletion Request — Groovia');
    payload.set('from_name', 'Groovia Data Deletion Form');
  } else {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  if (!process.env.WEB3FORMS_ACCESS_KEY) {
    return NextResponse.json({ success: false }, { status: 503 });
  }

  try {
    const upstream = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
      body: payload,
      cache: 'no-store',
    });
    const result = await upstream.json();
    if (!upstream.ok || result.success !== true) {
      return NextResponse.json({ success: false }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 502 });
  }
}
