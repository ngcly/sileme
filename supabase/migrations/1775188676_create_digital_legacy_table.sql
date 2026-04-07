-- Migration: create_digital_legacy_table
-- Created at: 1775188676

CREATE TABLE IF NOT EXISTS digital_legacy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  asset_type TEXT,
  asset_name TEXT,
  account_info TEXT,
  inheritance_method TEXT,
  password_hint TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);;