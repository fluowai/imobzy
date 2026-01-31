-- Add profile_picture_url to whatsapp_instances table
-- Execute in Supabase SQL Editor

ALTER TABLE whatsapp_instances
ADD COLUMN IF NOT EXISTS profile_picture_url TEXT;

-- Update status check constraint if necessary (already exists as 'connected', 'disconnected', 'qr_code')
-- But some Evolution API statuses might vary, let's make it more flexible if needed.
-- For now, we'll keep the existing constraint but allow for meta information.
