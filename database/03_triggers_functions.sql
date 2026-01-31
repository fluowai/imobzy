-- ============================================
-- IMOBZY DATABASE - TRIGGERS & FUNCTIONS
-- Auto-updates, Validations, Business Logic
-- ============================================

-- ============================================
-- 1. AUTO-UPDATE TRIGGERS
-- ============================================

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_tenants_updated_at BEFORE UPDATE ON tenants
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rural_details_updated_at BEFORE UPDATE ON rural_property_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_landing_pages_updated_at BEFORE UPDATE ON landing_pages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_whatsapp_instances_updated_at BEFORE UPDATE ON whatsapp_instances
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_whatsapp_contacts_updated_at BEFORE UPDATE ON whatsapp_contacts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_proposals_updated_at BEFORE UPDATE ON proposals
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ai_agents_updated_at BEFORE UPDATE ON ai_agents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_api_credentials_updated_at BEFORE UPDATE ON api_credentials
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 2. SLUG GENERATION
-- ============================================

-- Function to auto-generate slug from title
CREATE OR REPLACE FUNCTION generate_slug()
RETURNS TRIGGER AS $$
DECLARE
  base_slug TEXT;
  final_slug TEXT;
  counter INT := 0;
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    -- Generate base slug from title
    base_slug := LOWER(REGEXP_REPLACE(NEW.title, '[^a-zA-Z0-9]+', '-', 'g'));
    base_slug := TRIM(BOTH '-' FROM base_slug);
    
    -- Add random suffix to ensure uniqueness
    final_slug := base_slug || '-' || SUBSTRING(gen_random_uuid()::TEXT FROM 1 FOR 8);
    
    NEW.slug := final_slug;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables with slug
CREATE TRIGGER generate_property_slug BEFORE INSERT ON properties
  FOR EACH ROW EXECUTE FUNCTION generate_slug();

CREATE TRIGGER generate_landing_page_slug BEFORE INSERT ON landing_pages
  FOR EACH ROW EXECUTE FUNCTION generate_slug();

-- ============================================
-- 3. LEAD SCORING
-- ============================================

-- Function to calculate lead score
CREATE OR REPLACE FUNCTION calculate_lead_score()
RETURNS TRIGGER AS $$
DECLARE
  score INT := 0;
BEGIN
  -- Base score
  score := 10;
  
  -- Has email: +20
  IF NEW.email IS NOT NULL AND NEW.email != '' THEN
    score := score + 20;
  END IF;
  
  -- Has phone: +20
  IF NEW.phone IS NOT NULL AND NEW.phone != '' THEN
    score := score + 20;
  END IF;
  
  -- Has CPF/CNPJ: +15
  IF NEW.cpf_cnpj IS NOT NULL AND NEW.cpf_cnpj != '' THEN
    score := score + 15;
  END IF;
  
  -- Has budget: +25
  IF NEW.budget_min IS NOT NULL OR NEW.budget_max IS NOT NULL THEN
    score := score + 25;
  END IF;
  
  -- Interested in property: +30
  IF NEW.interested_property_id IS NOT NULL THEN
    score := score + 30;
  END IF;
  
  -- Is qualified: +50
  IF NEW.is_qualified = true THEN
    score := score + 50;
  END IF;
  
  NEW.score := LEAST(score, 100); -- Cap at 100
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calculate_lead_score_trigger
  BEFORE INSERT OR UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION calculate_lead_score();

-- ============================================
-- 4. PROPERTY METRICS
-- ============================================

-- Function to increment property views
CREATE OR REPLACE FUNCTION increment_property_views(property_uuid UUID)
RETURNS void AS $$
BEGIN
  UPDATE properties
  SET views_count = views_count + 1
  WHERE id = property_uuid;
END;
$$ LANGUAGE plpgsql;

-- Function to update property leads count
CREATE OR REPLACE FUNCTION update_property_leads_count()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.interested_property_id IS NOT NULL THEN
    UPDATE properties
    SET leads_count = (
      SELECT COUNT(*) FROM leads
      WHERE interested_property_id = NEW.interested_property_id
      AND deleted_at IS NULL
    )
    WHERE id = NEW.interested_property_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_property_leads_trigger
  AFTER INSERT OR UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION update_property_leads_count();

-- ============================================
-- 5. LANDING PAGE METRICS
-- ============================================

-- Function to update landing page conversion rate
CREATE OR REPLACE FUNCTION update_landing_page_conversion()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE landing_pages
  SET 
    leads_generated = (
      SELECT COUNT(*) FROM leads
      WHERE source = 'LANDING_PAGE'
      AND source_detail = NEW.id::TEXT
    ),
    conversion_rate = CASE
      WHEN unique_visitors > 0 THEN
        (SELECT COUNT(*) FROM leads WHERE source = 'LANDING_PAGE' AND source_detail = NEW.id::TEXT)::DECIMAL / unique_visitors * 100
      ELSE 0
    END
  WHERE id = NEW.id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_lp_conversion_trigger
  AFTER UPDATE OF unique_visitors ON landing_pages
  FOR EACH ROW EXECUTE FUNCTION update_landing_page_conversion();

-- ============================================
-- 6. WHATSAPP MESSAGE SYNC
-- ============================================

-- Function to create lead from WhatsApp contact
CREATE OR REPLACE FUNCTION create_lead_from_whatsapp()
RETURNS TRIGGER AS $$
DECLARE
  existing_lead UUID;
  tenant UUID;
BEGIN
  -- Get tenant_id from contact
  SELECT tenant_id INTO tenant FROM whatsapp_contacts WHERE id = NEW.contact_id;
  
  -- Check if lead already exists for this contact
  SELECT lead_id INTO existing_lead FROM whatsapp_contacts WHERE id = NEW.contact_id;
  
  -- If no lead exists and message is inbound, create one
  IF existing_lead IS NULL AND NEW.direction = 'inbound' THEN
    INSERT INTO leads (
      tenant_id,
      name,
      phone,
      status,
      source,
      source_detail
    )
    SELECT
      tenant,
      COALESCE(wc.name, wc.phone_number),
      wc.phone_number,
      'NEW',
      'WHATSAPP',
      wi.instance_name
    FROM whatsapp_contacts wc
    JOIN whatsapp_instances wi ON wc.instance_id = wi.id
    WHERE wc.id = NEW.contact_id
    RETURNING id INTO existing_lead;
    
    -- Link contact to new lead
    UPDATE whatsapp_contacts
    SET lead_id = existing_lead
    WHERE id = NEW.contact_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER create_lead_from_whatsapp_trigger
  AFTER INSERT ON whatsapp_messages
  FOR EACH ROW EXECUTE FUNCTION create_lead_from_whatsapp();

-- ============================================
-- 7. APPOINTMENT REMINDERS
-- ============================================

-- Function to check for upcoming appointments (call from cron)
CREATE OR REPLACE FUNCTION get_appointments_needing_reminders()
RETURNS TABLE (
  appointment_id UUID,
  lead_email VARCHAR,
  lead_phone VARCHAR,
  start_time TIMESTAMPTZ,
  title VARCHAR
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    a.id,
    l.email,
    l.phone,
    a.start_time,
    a.title
  FROM appointments a
  LEFT JOIN leads l ON a.lead_id = l.id
  WHERE
    a.status = 'SCHEDULED'
    AND a.reminder_sent = false
    AND a.start_time BETWEEN NOW() AND NOW() + INTERVAL '24 hours'
  ORDER BY a.start_time;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- 8. FULL-TEXT SEARCH
-- ============================================

-- Function to search properties
CREATE OR REPLACE FUNCTION search_properties(
  search_query TEXT,
  tenant_uuid UUID,
  property_type VARCHAR DEFAULT NULL,
  min_price DECIMAL DEFAULT NULL,
  max_price DECIMAL DEFAULT NULL,
  city_filter VARCHAR DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  title VARCHAR,
  description TEXT,
  price DECIMAL,
  city VARCHAR,
  rank REAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.title,
    p.description,
    p.price,
    p.city,
    ts_rank(
      to_tsvector('portuguese', p.title || ' ' || COALESCE(p.description, '') || ' ' || COALESCE(p.city, '')),
      plainto_tsquery('portuguese', search_query)
    ) AS rank
  FROM properties p
  WHERE
    p.tenant_id = tenant_uuid
    AND p.deleted_at IS NULL
    AND p.is_published = true
    AND to_tsvector('portuguese', p.title || ' ' || COALESCE(p.description, '')) @@ plainto_tsquery('portuguese', search_query)
    AND (property_type IS NULL OR p.type = property_type)
    AND (min_price IS NULL OR p.price >= min_price)
    AND (max_price IS NULL OR p.price <= max_price)
    AND (city_filter IS NULL OR p.city ILIKE city_filter)
  ORDER BY rank DESC, p.created_at DESC
  LIMIT 50;
END;
$$ LANGUAGE plpgsql;

-- Function to search leads
CREATE OR REPLACE FUNCTION search_leads(
  search_query TEXT,
  tenant_uuid UUID
)
RETURNS TABLE (
  id UUID,
  name VARCHAR,
  email VARCHAR,
  phone VARCHAR,
  status VARCHAR,
  rank REAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    l.id,
    l.name,
    l.email,
    l.phone,
    l.status,
    ts_rank(
      to_tsvector('portuguese', l.name || ' ' || COALESCE(l.email, '') || ' ' || COALESCE(l.phone, '')),
      plainto_tsquery('portuguese', search_query)
    ) AS rank
  FROM leads l
  WHERE
    l.tenant_id = tenant_uuid
    AND l.deleted_at IS NULL
    AND to_tsvector('portuguese', l.name || ' ' || COALESCE(l.email, '') || ' ' || COALESCE(l.phone, '')) @@ plainto_tsquery('portuguese', search_query)
  ORDER BY rank DESC, l.created_at DESC
  LIMIT 50;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- 9. ANALYTICS FUNCTIONS
-- ============================================

-- Function to get dashboard metrics
CREATE OR REPLACE FUNCTION get_dashboard_metrics(tenant_uuid UUID)
RETURNS TABLE (
  total_properties BIGINT,
  active_properties BIGINT,
  sold_properties BIGINT,
  total_leads BIGINT,
  new_leads BIGINT,
  qualified_leads BIGINT,
  total_appointments BIGINT,
  upcoming_appointments BIGINT,
  avg_property_price DECIMAL,
  total_property_value DECIMAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    COUNT(DISTINCT p.id) FILTER (WHERE p.deleted_at IS NULL),
    COUNT(DISTINCT p.id) FILTER (WHERE p.status = 'AVAILABLE' AND p.deleted_at IS NULL),
    COUNT(DISTINCT p.id) FILTER (WHERE p.status = 'SOLD' AND p.deleted_at IS NULL),
    COUNT(DISTINCT l.id) FILTER (WHERE l.deleted_at IS NULL),
    COUNT(DISTINCT l.id) FILTER (WHERE l.status = 'NEW' AND l.deleted_at IS NULL),
    COUNT(DISTINCT l.id) FILTER (WHERE l.is_qualified = true AND l.deleted_at IS NULL),
    COUNT(DISTINCT a.id),
    COUNT(DISTINCT a.id) FILTER (WHERE a.start_time > NOW() AND a.status = 'SCHEDULED'),
    AVG(p.price) FILTER (WHERE p.deleted_at IS NULL AND p.status = 'AVAILABLE'),
    SUM(p.price) FILTER (WHERE p.deleted_at IS NULL AND p.status = 'AVAILABLE')
  FROM tenants t
  LEFT JOIN properties p ON p.tenant_id = t.id
  LEFT JOIN leads l ON l.tenant_id = t.id
  LEFT JOIN appointments a ON a.tenant_id = t.id
  WHERE t.id = tenant_uuid;
END;
$$ LANGUAGE plpgsql;

-- Function to get lead pipeline stats
CREATE OR REPLACE FUNCTION get_lead_pipeline_stats(tenant_uuid UUID)
RETURNS TABLE (
  status VARCHAR,
  count BIGINT,
  total_value DECIMAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    l.status,
    COUNT(*)::BIGINT,
    SUM(COALESCE(l.budget_max, l.budget_min, 0))
  FROM leads l
  WHERE
    l.tenant_id = tenant_uuid
    AND l.deleted_at IS NULL
  GROUP BY l.status
  ORDER BY
    CASE l.status
      WHEN 'NEW' THEN 1
      WHEN 'QUALIFICATION' THEN 2
      WHEN 'VISIT' THEN 3
      WHEN 'PROPOSAL' THEN 4
      WHEN 'CLOSED_WON' THEN 5
      WHEN 'CLOSED_LOST' THEN 6
    END;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- 10. UTILITY FUNCTIONS
-- ============================================

-- Function to soft delete (set deleted_at)
CREATE OR REPLACE FUNCTION soft_delete(
  table_name TEXT,
  record_id UUID
)
RETURNS void AS $$
BEGIN
  EXECUTE format('UPDATE %I SET deleted_at = NOW() WHERE id = $1', table_name)
  USING record_id;
END;
$$ LANGUAGE plpgsql;

-- Function to restore soft deleted record
CREATE OR REPLACE FUNCTION restore_deleted(
  table_name TEXT,
  record_id UUID
)
RETURNS void AS $$
BEGIN
  EXECUTE format('UPDATE %I SET deleted_at = NULL WHERE id = $1', table_name)
  USING record_id;
END;
$$ LANGUAGE plpgsql;

-- Function to permanently delete old soft-deleted records
CREATE OR REPLACE FUNCTION cleanup_old_deleted_records(days_old INT DEFAULT 90)
RETURNS void AS $$
DECLARE
  table_record RECORD;
BEGIN
  FOR table_record IN
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'public'
    AND tablename IN (
      'tenants', 'users', 'properties', 'leads', 'landing_pages',
      'whatsapp_instances', 'proposals', 'appointments'
    )
  LOOP
    EXECUTE format(
      'DELETE FROM %I WHERE deleted_at < NOW() - INTERVAL ''%s days''',
      table_record.tablename,
      days_old
    );
  END LOOP;
END;
$$ LANGUAGE plpgsql;
