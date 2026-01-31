-- ============================================
-- IMOBZY DATABASE - ROW LEVEL SECURITY (RLS)
-- Multi-tenant isolation and access control
-- ============================================

-- ============================================
-- 1. ENABLE RLS ON ALL TABLES
-- ============================================

ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE rural_property_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE landing_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE landing_page_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_instances ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_executions ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 2. HELPER FUNCTIONS FOR RLS
-- ============================================

-- Get current user's tenant_id
CREATE OR REPLACE FUNCTION get_current_tenant_id()
RETURNS UUID AS $$
BEGIN
  RETURN NULLIF(current_setting('app.current_tenant_id', true), '')::UUID;
EXCEPTION
  WHEN OTHERS THEN
    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get current user's role
CREATE OR REPLACE FUNCTION get_current_user_role()
RETURNS VARCHAR AS $$
BEGIN
  RETURN current_setting('app.current_user_role', true);
EXCEPTION
  WHEN OTHERS THEN
    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if current user is super admin
CREATE OR REPLACE FUNCTION is_super_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN get_current_user_role() = 'SUPER_ADMIN';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- 3. TENANT ISOLATION POLICIES
-- ============================================

-- Tenants: Super admins see all, others see only their tenant
CREATE POLICY tenants_select_policy ON tenants
  FOR SELECT
  USING (
    is_super_admin() OR
    id = get_current_tenant_id()
  );

CREATE POLICY tenants_insert_policy ON tenants
  FOR INSERT
  WITH CHECK (is_super_admin());

CREATE POLICY tenants_update_policy ON tenants
  FOR UPDATE
  USING (
    is_super_admin() OR
    id = get_current_tenant_id()
  );

-- Users: See only users from same tenant
CREATE POLICY users_select_policy ON users
  FOR SELECT
  USING (
    is_super_admin() OR
    tenant_id = get_current_tenant_id()
  );

CREATE POLICY users_insert_policy ON users
  FOR INSERT
  WITH CHECK (
    is_super_admin() OR
    tenant_id = get_current_tenant_id()
  );

CREATE POLICY users_update_policy ON users
  FOR UPDATE
  USING (
    is_super_admin() OR
    tenant_id = get_current_tenant_id()
  );

-- Properties: Tenant isolation
CREATE POLICY properties_select_policy ON properties
  FOR SELECT
  USING (
    is_super_admin() OR
    tenant_id = get_current_tenant_id()
  );

CREATE POLICY properties_insert_policy ON properties
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY properties_update_policy ON properties
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY properties_delete_policy ON properties
  FOR DELETE
  USING (tenant_id = get_current_tenant_id());

-- Rural Property Details: Inherit from properties
CREATE POLICY rural_details_select_policy ON rural_property_details
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM properties p
      WHERE p.id = rural_property_details.property_id
      AND (is_super_admin() OR p.tenant_id = get_current_tenant_id())
    )
  );

CREATE POLICY rural_details_insert_policy ON rural_property_details
  FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM properties p
      WHERE p.id = rural_property_details.property_id
      AND p.tenant_id = get_current_tenant_id()
    )
  );

CREATE POLICY rural_details_update_policy ON rural_property_details
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM properties p
      WHERE p.id = rural_property_details.property_id
      AND p.tenant_id = get_current_tenant_id()
    )
  );

-- Leads: Tenant isolation
CREATE POLICY leads_select_policy ON leads
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY leads_insert_policy ON leads
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY leads_update_policy ON leads
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY leads_delete_policy ON leads
  FOR DELETE
  USING (tenant_id = get_current_tenant_id());

-- Lead Activities: Tenant isolation
CREATE POLICY activities_select_policy ON lead_activities
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY activities_insert_policy ON lead_activities
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

-- Landing Pages: Tenant isolation
CREATE POLICY landing_pages_select_policy ON landing_pages
  FOR SELECT
  USING (
    is_published = true OR
    tenant_id = get_current_tenant_id()
  );

CREATE POLICY landing_pages_insert_policy ON landing_pages
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY landing_pages_update_policy ON landing_pages
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY landing_pages_delete_policy ON landing_pages
  FOR DELETE
  USING (tenant_id = get_current_tenant_id());

-- Landing Page Analytics: Public insert, tenant select
CREATE POLICY lp_analytics_select_policy ON landing_page_analytics
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM landing_pages lp
      WHERE lp.id = landing_page_analytics.landing_page_id
      AND lp.tenant_id = get_current_tenant_id()
    )
  );

CREATE POLICY lp_analytics_insert_policy ON landing_page_analytics
  FOR INSERT
  WITH CHECK (true); -- Allow public to track analytics

-- WhatsApp Instances: Tenant isolation
CREATE POLICY whatsapp_instances_select_policy ON whatsapp_instances
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY whatsapp_instances_insert_policy ON whatsapp_instances
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY whatsapp_instances_update_policy ON whatsapp_instances
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

-- WhatsApp Contacts: Tenant isolation
CREATE POLICY whatsapp_contacts_select_policy ON whatsapp_contacts
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY whatsapp_contacts_insert_policy ON whatsapp_contacts
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY whatsapp_contacts_update_policy ON whatsapp_contacts
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

-- WhatsApp Messages: Tenant isolation
CREATE POLICY whatsapp_messages_select_policy ON whatsapp_messages
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY whatsapp_messages_insert_policy ON whatsapp_messages
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

-- Proposals: Tenant isolation
CREATE POLICY proposals_select_policy ON proposals
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY proposals_insert_policy ON proposals
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY proposals_update_policy ON proposals
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

-- Appointments: Tenant isolation
CREATE POLICY appointments_select_policy ON appointments
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY appointments_insert_policy ON appointments
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY appointments_update_policy ON appointments
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY appointments_delete_policy ON appointments
  FOR DELETE
  USING (tenant_id = get_current_tenant_id());

-- AI Agents: Tenant isolation
CREATE POLICY ai_agents_select_policy ON ai_agents
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY ai_agents_insert_policy ON ai_agents
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY ai_agents_update_policy ON ai_agents
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

-- AI Executions: Tenant isolation
CREATE POLICY ai_executions_select_policy ON ai_executions
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY ai_executions_insert_policy ON ai_executions
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

-- API Credentials: Tenant isolation
CREATE POLICY api_credentials_select_policy ON api_credentials
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY api_credentials_insert_policy ON api_credentials
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

CREATE POLICY api_credentials_update_policy ON api_credentials
  FOR UPDATE
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY api_credentials_delete_policy ON api_credentials
  FOR DELETE
  USING (tenant_id = get_current_tenant_id());

-- Analytics Events: Tenant isolation
CREATE POLICY analytics_events_select_policy ON analytics_events
  FOR SELECT
  USING (tenant_id = get_current_tenant_id());

CREATE POLICY analytics_events_insert_policy ON analytics_events
  FOR INSERT
  WITH CHECK (tenant_id = get_current_tenant_id());

-- ============================================
-- 4. ROLE-BASED ACCESS CONTROL
-- ============================================

-- Function to check user permissions
CREATE OR REPLACE FUNCTION has_permission(required_permission TEXT)
RETURNS BOOLEAN AS $$
DECLARE
  user_permissions JSONB;
BEGIN
  SELECT permissions INTO user_permissions
  FROM users
  WHERE auth_id = auth.uid();
  
  RETURN user_permissions ? required_permission;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Example: Only OWNER and MANAGER can delete properties
CREATE POLICY properties_delete_role_policy ON properties
  FOR DELETE
  USING (
    tenant_id = get_current_tenant_id() AND
    get_current_user_role() IN ('OWNER', 'MANAGER')
  );

-- ============================================
-- 5. PUBLIC ACCESS POLICIES
-- ============================================

-- Allow public to view published properties (for website)
CREATE POLICY properties_public_select_policy ON properties
  FOR SELECT
  USING (is_published = true AND deleted_at IS NULL);

-- Allow public to view published landing pages
CREATE POLICY landing_pages_public_select_policy ON landing_pages
  FOR SELECT
  USING (is_published = true AND deleted_at IS NULL);

-- ============================================
-- 6. GRANT PERMISSIONS
-- ============================================

-- Grant usage on schema
GRANT USAGE ON SCHEMA public TO authenticated, anon;

-- Grant select on all tables to authenticated users
GRANT SELECT ON ALL TABLES IN SCHEMA public TO authenticated;

-- Grant insert/update/delete based on RLS policies
GRANT INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;

-- Grant execute on all functions
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated, anon;

-- Grant usage on sequences
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO authenticated;
