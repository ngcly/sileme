-- Migration: create_funeral_preferences_table
-- Created at: 1775195039

CREATE TABLE IF NOT EXISTS funeral_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  body_disposal TEXT,
  ceremony_type TEXT,
  religion_type TEXT,
  burial_location TEXT,
  coffin_type TEXT,
  urn_type TEXT,
  music_preferences TEXT,
  flower_preferences TEXT,
  obituary_text TEXT,
  guest_list TEXT,
  budget_range TEXT,
  special_instructions TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);;