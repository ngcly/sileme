-- Migration: create_medical_wishes
-- Created at: 1775194974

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
);;