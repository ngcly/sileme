-- Migration: create_end_of_life_plans
-- Created at: 1775194942

CREATE TABLE IF NOT EXISTS end_of_life_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  plan_type TEXT NOT NULL,
  title TEXT NOT NULL,
  content JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);;