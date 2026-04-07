-- Migration: create_memorials_table
-- Created at: 1775188683

CREATE TABLE IF NOT EXISTS memorials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  deceased_name TEXT,
  birth_date DATE,
  death_date DATE,
  avatar_url TEXT,
  biography TEXT,
  visit_count INTEGER DEFAULT 0,
  is_public BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);;