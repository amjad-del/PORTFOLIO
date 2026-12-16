-- =========================================================
-- Supabase Schema for Portfolio Contact Form
-- Run this in: Supabase Dashboard -> SQL Editor
-- =========================================================

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 254),
  subject text not null check (char_length(trim(subject)) between 1 and 200),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Allow anonymous visitors to submit messages, but never read/update/delete others' messages.
drop policy if exists "Allow public contact form inserts" on public.contact_messages;

create policy "Allow public contact form inserts"
  on public.contact_messages
  for insert
  to anon
  with check (true);
