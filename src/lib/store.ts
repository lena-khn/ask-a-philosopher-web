// Server-only: saves form submissions into the app's Supabase project (tables in supabase/website.sql).
// Needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the Vercel project settings — never in client code.
import 'server-only';

import { createClient } from '@supabase/supabase-js';

export function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
export const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const NOT_CONNECTED = { ok: false, error: 'Sign-ups are not connected yet. Please try again soon.' };
