import { NextResponse } from 'next/server';

import { EMAIL, NOT_CONNECTED, clean, db } from '@/lib/store';

const TOPICS = ['Help with the app', 'Account & data', 'Billing', 'Historical accuracy', 'Press & partnerships', 'Something else'];

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });
  const email = clean(body.email, 320).toLowerCase();
  const message = clean(body.message, 5000);
  const topic = TOPICS.includes(body.topic) ? body.topic : 'Something else';
  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ ok: false, error: 'Please tell us a little more (at least 10 characters).' }, { status: 400 });

  const client = db();
  if (!client) return NextResponse.json({ ...NOT_CONNECTED, error: 'The contact form is not connected yet. Please try again soon.' }, { status: 503 });
  const { error } = await client.from('website_messages').insert({ email, name: clean(body.name, 80) || null, topic, message });
  if (error) return NextResponse.json({ ok: false, error: 'Something went wrong. Please try again.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
