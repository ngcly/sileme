-- Migration: create_service_orders_table
-- Created at: 1775188670

CREATE TABLE IF NOT EXISTS service_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  order_number TEXT,
  service_type TEXT,
  service_mode TEXT,
  body_disposal TEXT,
  additional_services JSONB DEFAULT '[]',
  status TEXT DEFAULT 'pending',
  scheduled_time TIMESTAMPTZ,
  funeral_home TEXT,
  total_amount DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);;