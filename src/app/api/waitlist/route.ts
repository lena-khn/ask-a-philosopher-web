import { NextResponse } from 'next/server';

import { EMAIL, NOT_CONNECTED, clean, db } from '@/lib/store';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (clean(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot: bots fill hidden fields
  const email = clean(body.email, 320).toLowerCase();
  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  if (body.consent !== true) return NextResponse.json({ ok: false, error: 'Please agree to receive the launch email.' }, { status: 400 });

  const client = db();
  if (!client) return NextResponse.json(NOT_CONNECTED, { status: 503 });
  const { error } = await client.from('website_waitlist').upsert(
    { email, first_name: clean(body.firstName, 60) || null, favourite: clean(body.favourite, 40) || null, platform: clean(body.platform, 20) || 'android' },
    { onConflict: 'email', ignoreDuplicates: true },
  );
  if (error) return NextResponse.json({ ok: false, error: 'Something went wrong. Please try again.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
