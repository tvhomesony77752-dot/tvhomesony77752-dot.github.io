/*
# Create newsletter_subscribers table (single-tenant, no auth)

1. New Tables
- `newsletter_subscribers`
- `id` (uuid, primary key, auto-generated)
- `email` (text, unique, not null) — subscriber email address
- `created_at` (timestamp, defaults to now)

2. Security
- Enable RLS on `newsletter_subscribers`.
- Grant INSERT (and SELECT for duplicate detection UX) to `anon` + `authenticated`
  because the landing page has no sign-in and anyone may join the list.
- INSERT policy scoped to the anon/authenticated roles; SELECT limited to the
  columns the page needs (email + created_at).
- No UPDATE/DELETE grants: subscribers cannot modify or remove other rows
  through the public page.

3. Notes
- Single-tenant: no `user_id`, no `auth.uid()` — this is a public signup list.
- Duplicate emails are rejected by the unique constraint; the frontend
  surfaces a friendly "already subscribed" message.
*/

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT INSERT (email) ON newsletter_subscribers TO anon, authenticated;
GRANT SELECT (email, created_at) ON newsletter_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "anyone can subscribe" ON newsletter_subscribers;
CREATE POLICY "anyone can subscribe"
ON newsletter_subscribers FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anyone can read subscriber emails" ON newsletter_subscribers;
CREATE POLICY "anyone can read subscriber emails"
ON newsletter_subscribers FOR SELECT
TO anon, authenticated
USING (true);
