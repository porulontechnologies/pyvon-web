-- ============================================================
-- Pyvon Tech — Supabase Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. Page content (CMS)
CREATE TABLE IF NOT EXISTS page_contents (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_name    TEXT NOT NULL,
  section_key  TEXT NOT NULL,
  content      JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (page_name, section_key)
);

-- Index for fast page-level lookups
CREATE INDEX IF NOT EXISTS idx_page_contents_page ON page_contents (page_name);

-- 2. Admins table (maps Supabase auth users to admin role)
CREATE TABLE IF NOT EXISTS admins (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id)
);

-- 3. Contact form submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  company    TEXT,
  subject    TEXT DEFAULT 'General Inquiry',
  message    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- Row Level Security
-- ============================================================

-- page_contents: public read, no direct client writes (server uses service role)
ALTER TABLE page_contents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read page content"
  ON page_contents FOR SELECT
  USING (true);

-- admins: only the user themselves can read their own row
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read own record"
  ON admins FOR SELECT
  USING (auth.uid() = user_id);

-- contact_submissions: only service role can read (admin API) — clients can insert
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

-- ============================================================
-- Seed: Create your first admin user
-- ============================================================
-- Step 1: Sign up via Supabase Auth (Dashboard → Authentication → Users → Add user)
--         or use the /admin/login page once a user exists.
-- Step 2: Run the INSERT below with the user's UUID from the Auth tab:
--
-- INSERT INTO admins (user_id) VALUES ('paste-user-uuid-here');

-- ============================================================
-- Optional: Seed default page content
-- ============================================================
-- You can leave this empty — the frontend falls back to defaultContent.js
-- when no DB rows exist. Once you save via the Admin CMS, rows are created.
