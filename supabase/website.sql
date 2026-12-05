-- Tables for the website's waitlist and contact forms. NOT applied yet: run once in the Supabase SQL editor
-- of the app's project when the site goes live. Only the server (service role key) writes to them;
-- row-level security is on with no policies, so the public anon key can neither read nor write.

create table if not exists public.website_waitlist (
  id bigint generated always as identity primary key,
  email text not null unique,
  first_name text,
  favourite text,
  platform text not null default 'android',
  created_at timestamptz not null default now()
);

create table if not exists public.website_messages (
  id bigint generated always as identity primary key,
  email text not null,
  name text,
  topic text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.website_waitlist enable row level security;
alter table public.website_messages enable row level security;
