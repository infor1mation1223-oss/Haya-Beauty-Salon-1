/*
# Create bookings and contacts tables for Haya Beauty Salon

1. New Tables
- `bookings`: Stores appointment booking requests submitted from the website.
  - id (uuid, primary key)
  - full_name (text, not null) — customer's full name
  - phone (text, not null) — customer's phone number
  - preferred_date (date, not null) — requested appointment date
  - preferred_time (text, not null) — requested appointment time slot
  - service (text, not null) — requested service category
  - message (text, nullable) — optional special requests or notes
  - status (text, default 'pending') — booking status for owner workflow
  - created_at (timestamptz, default now())

- `contacts`: Stores contact form submissions from the website.
  - id (uuid, primary key)
  - name (text, not null) — sender's name
  - email (text, nullable) — sender's email address
  - phone (text, nullable) — sender's phone number
  - message (text, not null) — the contact message
  - created_at (timestamptz, default now())

2. Security
- Enable RLS on both tables.
- Allow public (anon, authenticated) INSERT only — visitors can submit booking requests and contact messages.
- No public SELECT, UPDATE, or DELETE — only the salon owner (via service role / dashboard) can view or manage submissions.
- This ensures customer data is protected and only accessible to the salon owner.

3. Important Notes
- These tables are designed for a no-auth public website where visitors submit forms without signing in.
- All submissions are write-only from the frontend; reading and managing data is done through the Supabase dashboard by the salon owner.
- The `status` column on bookings allows the owner to track workflow (pending, confirmed, completed, cancelled).
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  service text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_bookings" ON bookings;
CREATE POLICY "anon_insert_bookings"
ON bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contacts" ON contacts;
CREATE POLICY "anon_insert_contacts"
ON contacts FOR INSERT
TO anon, authenticated
WITH CHECK (true);
