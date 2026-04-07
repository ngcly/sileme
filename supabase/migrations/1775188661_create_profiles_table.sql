-- Migration: create_profiles_table
-- Created at: 1775188661

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nickname TEXT,
  avatar_url TEXT,
  birth_date DATE,
  religion TEXT DEFAULT 'none',
  emergency_contacts JSONB DEFAULT '[]',
  health_devices JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);;