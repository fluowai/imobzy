-- Complete SQL to add all missing columns to landing_pages table
-- Execute this in Supabase SQL Editor

-- Add content column (stores complete JSON)
ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS content JSONB;

-- Add video_urls column
ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS video_urls TEXT[] DEFAULT '{}';

-- Add rural_data column
ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS rural_data JSONB;

-- Add SEO columns (using correct names from interface)
ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS seo_title VARCHAR(255);

ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS seo_description TEXT;

ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS seo_keywords TEXT[];

-- Add comments
COMMENT ON COLUMN landing_pages.content IS 'Complete JSON content of the landing page';
COMMENT ON COLUMN landing_pages.video_urls IS 'Array of video URLs (YouTube, Vimeo, etc.)';
COMMENT ON COLUMN landing_pages.rural_data IS 'Rural property specific data';
COMMENT ON COLUMN landing_pages.seo_title IS 'SEO optimized title';
COMMENT ON COLUMN landing_pages.seo_description IS 'SEO optimized description';
COMMENT ON COLUMN landing_pages.seo_keywords IS 'SEO keywords array';

-- Verify columns were added
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'landing_pages' 
  AND column_name IN ('content', 'video_urls', 'rural_data', 'seo_title', 'seo_description', 'seo_keywords')
ORDER BY column_name;
