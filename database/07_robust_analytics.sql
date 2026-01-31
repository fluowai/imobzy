-- Robust Analytics and Media Support for Landing Pages
-- Execute in Supabase SQL Editor

-- 1. Add image_urls column to landing_pages
ALTER TABLE landing_pages 
ADD COLUMN IF NOT EXISTS image_urls TEXT[] DEFAULT '{}';

-- 2. Create a generic increment function for counters
-- This is a standard Supabase/PostgreSQL function used for counters
CREATE OR REPLACE FUNCTION increment(table_name TEXT, row_id UUID, column_name TEXT)
RETURNS void AS $$
BEGIN
  EXECUTE format('UPDATE %I SET %I = %I + 1 WHERE id = $1', table_name, column_name, column_name)
  USING row_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Ensure the analytics table supports extended event tracking
-- (The table was already created in 01_core_schema.sql, this ensures it's up to date)
ALTER TABLE landing_page_analytics
ADD COLUMN IF NOT EXISTS scroll_depth INT,
ADD COLUMN IF NOT EXISTS element_id TEXT,
ADD COLUMN IF NOT EXISTS time_spent_seconds INT;

-- 4. Add index for faster analytics queries
CREATE INDEX IF NOT EXISTS idx_lp_analytics_composite ON landing_page_analytics(landing_page_id, event_type);

-- 5. Add comment for clarity
COMMENT ON COLUMN landing_pages.image_urls IS 'Array of actual property image URLs used in this landing page';
