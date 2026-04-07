-- Migration: create_end_of_life_plans_tables
-- Created at: 1775194868

CREATE TABLE IF NOT EXISTS end_of_life_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  plan_type TEXT NOT NULL,
  title TEXT NOT NULL,
  content JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS emergency_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  name TEXT NOT NULL,
  relationship TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  is_primary BOOLEAN DEFAULT false,
  notify_order INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS medical_wishes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  cpr_wish TEXT DEFAULT 'unsure',
  ventilator_wish TEXT DEFAULT 'unsure',
  tube_feeding_wish TEXT DEFAULT 'unsure',
  dialysis_wish TEXT DEFAULT 'unsure',
  organ_donor TEXT DEFAULT 'unsure',
  pain_management TEXT DEFAULT 'comfort',
  additional_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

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