-- Add missing columns to leads table for automation and qualification tracking
-- Execute in Supabase SQL Editor

ALTER TABLE leads
ADD COLUMN IF NOT EXISTS last_contact_at TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS is_qualified BOOLEAN DEFAULT false;

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_leads_last_contact ON leads(last_contact_at);
CREATE INDEX IF NOT EXISTS idx_leads_is_qualified ON leads(is_qualified);
