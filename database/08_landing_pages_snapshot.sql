-- Snapshot property data into landing_pages for better performance and robustness
-- Execute in Supabase SQL Editor

ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS property_price DECIMAL(15, 2),
ADD COLUMN IF NOT EXISTS property_area DECIMAL(12, 2),
ADD COLUMN IF NOT EXISTS property_area_unit VARCHAR(20),
ADD COLUMN IF NOT EXISTS property_type VARCHAR(50),
ADD COLUMN IF NOT EXISTS property_city VARCHAR(255),
ADD COLUMN IF NOT EXISTS property_state VARCHAR(2);

-- Add comments
COMMENT ON COLUMN landing_pages.property_price IS 'Snapshot of property price at creation';
COMMENT ON COLUMN landing_pages.property_area IS 'Snapshot of property area at creation';
COMMENT ON COLUMN landing_pages.property_type IS 'Snapshot of property type (RURAL/URBAN)';
