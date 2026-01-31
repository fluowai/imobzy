-- ============================================
-- IMOBZY DATABASE SCHEMA - SUBSCRIPTION PLANS
-- Advanced Plan Management System
-- Version: 12
-- ============================================

-- ============================================
-- 1. SUBSCRIPTION PLANS
-- ============================================

-- Main subscription plans table
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Basic Info
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  
  -- Pricing
  price_monthly DECIMAL(10, 2) NOT NULL,
  price_yearly DECIMAL(10, 2),
  currency VARCHAR(3) DEFAULT 'BRL',
  
  -- Trial
  trial_days INT DEFAULT 0,
  
  -- Status & Display
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_plans_active ON subscription_plans(is_active);
CREATE INDEX idx_plans_slug ON subscription_plans(slug);
CREATE INDEX idx_plans_display_order ON subscription_plans(display_order);

-- ============================================
-- 2. FEATURE CATEGORIES
-- ============================================

CREATE TABLE feature_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  icon VARCHAR(50),
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_feature_categories_slug ON feature_categories(slug);

-- ============================================
-- 3. FEATURE DEFINITIONS
-- ============================================

CREATE TABLE feature_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES feature_categories(id) ON DELETE SET NULL,
  
  -- Feature Info
  key VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  
  -- Limit Configuration
  limit_type VARCHAR(20) NOT NULL CHECK (limit_type IN ('BOOLEAN', 'NUMBER', 'UNLIMITED')),
  default_value JSONB DEFAULT '{}',
  
  -- Display
  display_order INT DEFAULT 0,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_feature_definitions_key ON feature_definitions(key);
CREATE INDEX idx_feature_definitions_category ON feature_definitions(category_id);

-- ============================================
-- 4. PLAN FEATURES (Limits per Plan)
-- ============================================

CREATE TABLE plan_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES subscription_plans(id) ON DELETE CASCADE,
  feature_key VARCHAR(100) NOT NULL,
  
  -- Limit Value
  -- For BOOLEAN: {enabled: true/false}
  -- For NUMBER: {max: 100}
  -- For UNLIMITED: {unlimited: true}
  limit_value JSONB NOT NULL DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(plan_id, feature_key)
);

CREATE INDEX idx_plan_features_plan ON plan_features(plan_id);
CREATE INDEX idx_plan_features_key ON plan_features(feature_key);

-- ============================================
-- 5. UPDATE TENANTS TABLE
-- ============================================

-- Add plan_id foreign key to tenants
ALTER TABLE tenants 
ADD COLUMN IF NOT EXISTS plan_id UUID REFERENCES subscription_plans(id),
ADD COLUMN IF NOT EXISTS plan_started_at TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_tenants_plan_id ON tenants(plan_id);

-- ============================================
-- 6. SEED DATA - FEATURE CATEGORIES
-- ============================================

INSERT INTO feature_categories (name, slug, icon, display_order) VALUES
('Limites Quantitativos', 'limits', '📊', 1),
('CRM e Leads', 'crm', '👥', 2),
('Marketing e Vendas', 'marketing', '📢', 3),
('Inteligência Artificial', 'ai', '🤖', 4),
('Integrações', 'integrations', '🔗', 5),
('Avançado', 'advanced', '⚡', 6);

-- ============================================
-- 7. SEED DATA - FEATURE DEFINITIONS
-- ============================================

-- Get category IDs for reference
DO $$
DECLARE
  cat_limits UUID;
  cat_crm UUID;
  cat_marketing UUID;
  cat_ai UUID;
  cat_integrations UUID;
  cat_advanced UUID;
BEGIN
  SELECT id INTO cat_limits FROM feature_categories WHERE slug = 'limits';
  SELECT id INTO cat_crm FROM feature_categories WHERE slug = 'crm';
  SELECT id INTO cat_marketing FROM feature_categories WHERE slug = 'marketing';
  SELECT id INTO cat_ai FROM feature_categories WHERE slug = 'ai';
  SELECT id INTO cat_integrations FROM feature_categories WHERE slug = 'integrations';
  SELECT id INTO cat_advanced FROM feature_categories WHERE slug = 'advanced';

  -- Limits
  INSERT INTO feature_definitions (category_id, key, name, description, limit_type, default_value, display_order) VALUES
  (cat_limits, 'max_users', 'Usuários', 'Número máximo de usuários no sistema', 'NUMBER', '{"max": 3}', 1),
  (cat_limits, 'max_properties', 'Imóveis', 'Número máximo de imóveis cadastrados', 'NUMBER', '{"max": 50}', 2),
  (cat_limits, 'max_whatsapp_instances', 'Instâncias WhatsApp', 'Número de conexões WhatsApp simultâneas', 'NUMBER', '{"max": 1}', 3),
  (cat_limits, 'max_landing_pages', 'Landing Pages', 'Número máximo de landing pages', 'NUMBER', '{"max": 10}', 4),
  (cat_limits, 'max_ai_agents', 'Agentes de IA', 'Número de agentes de IA ativos', 'NUMBER', '{"max": 0}', 5),
  (cat_limits, 'max_leads', 'Leads', 'Número máximo de leads no CRM', 'NUMBER', '{"max": 500}', 6),
  (cat_limits, 'max_storage_gb', 'Armazenamento (GB)', 'Espaço para fotos e vídeos', 'NUMBER', '{"max": 5}', 7),
  
  -- CRM
  (cat_crm, 'crm_advanced', 'CRM Avançado', 'Funil de vendas, automações e relatórios', 'BOOLEAN', '{"enabled": false}', 1),
  (cat_crm, 'lead_scoring', 'Lead Scoring', 'Pontuação automática de leads', 'BOOLEAN', '{"enabled": false}', 2),
  (cat_crm, 'automation_workflows', 'Workflows de Automação', 'Automações personalizadas', 'BOOLEAN', '{"enabled": false}', 3),
  
  -- Marketing
  (cat_marketing, 'ai_landing_pages', 'Landing Pages com IA', 'Geração automática de landing pages', 'BOOLEAN', '{"enabled": false}', 1),
  (cat_marketing, 'email_campaigns', 'Campanhas de Email', 'Email marketing integrado', 'BOOLEAN', '{"enabled": false}', 2),
  (cat_marketing, 'custom_domain', 'Domínio Customizado', 'Use seu próprio domínio', 'BOOLEAN', '{"enabled": false}', 3),
  (cat_marketing, 'white_label', 'White Label', 'Remova a marca Imobzy', 'BOOLEAN', '{"enabled": false}', 4),
  
  -- AI
  (cat_ai, 'ai_agents', 'Agentes de IA', 'Assistentes virtuais inteligentes', 'BOOLEAN', '{"enabled": false}', 1),
  (cat_ai, 'ai_chatbot', 'Chatbot com IA', 'Atendimento automático 24/7', 'BOOLEAN', '{"enabled": false}', 2),
  (cat_ai, 'ai_content_generation', 'Geração de Conteúdo', 'Descrições e textos automáticos', 'BOOLEAN', '{"enabled": false}', 3),
  
  -- Integrations
  (cat_integrations, 'portal_integrations', 'Integração com Portais', 'OLX, VivaReal, ZAP, etc.', 'BOOLEAN', '{"enabled": false}', 1),
  (cat_integrations, 'whatsapp_business', 'WhatsApp Business', 'API oficial do WhatsApp', 'BOOLEAN', '{"enabled": true}', 2),
  (cat_integrations, 'api_access', 'Acesso à API', 'API REST para integrações', 'BOOLEAN', '{"enabled": false}', 3),
  (cat_integrations, 'webhook_support', 'Webhooks', 'Notificações em tempo real', 'BOOLEAN', '{"enabled": false}', 4),
  
  -- Advanced
  (cat_advanced, 'advanced_analytics', 'Analytics Avançado', 'Dashboards e relatórios detalhados', 'BOOLEAN', '{"enabled": false}', 1),
  (cat_advanced, 'data_export', 'Exportação de Dados', 'Exporte todos os seus dados', 'BOOLEAN', '{"enabled": true}', 2),
  (cat_advanced, 'priority_support', 'Suporte Prioritário', 'Atendimento preferencial', 'BOOLEAN', '{"enabled": false}', 3),
  (cat_advanced, 'custom_reports', 'Relatórios Customizados', 'Crie relatórios personalizados', 'BOOLEAN', '{"enabled": false}', 4);
END $$;

-- ============================================
-- 8. SEED DATA - DEFAULT PLANS
-- ============================================

-- Create default plans
INSERT INTO subscription_plans (name, slug, description, price_monthly, price_yearly, trial_days, is_active, is_featured, display_order) VALUES
('Start', 'start', 'Ideal para começar sua jornada digital no mercado imobiliário', 99.00, 990.00, 14, true, false, 1),
('Pro', 'pro', 'Para imobiliárias que querem crescer com tecnologia avançada', 299.00, 2990.00, 14, true, true, 2),
('Enterprise', 'enterprise', 'Solução completa para grandes operações imobiliárias', 899.00, 8990.00, 30, true, false, 3);

-- ============================================
-- 9. SEED DATA - PLAN FEATURES
-- ============================================

DO $$
DECLARE
  plan_start UUID;
  plan_pro UUID;
  plan_enterprise UUID;
BEGIN
  SELECT id INTO plan_start FROM subscription_plans WHERE slug = 'start';
  SELECT id INTO plan_pro FROM subscription_plans WHERE slug = 'pro';
  SELECT id INTO plan_enterprise FROM subscription_plans WHERE slug = 'enterprise';

  -- START PLAN FEATURES
  INSERT INTO plan_features (plan_id, feature_key, limit_value) VALUES
  -- Limits
  (plan_start, 'max_users', '{"max": 3}'),
  (plan_start, 'max_properties', '{"max": 50}'),
  (plan_start, 'max_whatsapp_instances', '{"max": 1}'),
  (plan_start, 'max_landing_pages', '{"max": 5}'),
  (plan_start, 'max_ai_agents', '{"max": 0}'),
  (plan_start, 'max_leads', '{"max": 500}'),
  (plan_start, 'max_storage_gb', '{"max": 5}'),
  -- Features
  (plan_start, 'crm_advanced', '{"enabled": false}'),
  (plan_start, 'lead_scoring', '{"enabled": false}'),
  (plan_start, 'automation_workflows', '{"enabled": false}'),
  (plan_start, 'ai_landing_pages', '{"enabled": false}'),
  (plan_start, 'email_campaigns', '{"enabled": false}'),
  (plan_start, 'custom_domain', '{"enabled": false}'),
  (plan_start, 'white_label', '{"enabled": false}'),
  (plan_start, 'ai_agents', '{"enabled": false}'),
  (plan_start, 'ai_chatbot', '{"enabled": false}'),
  (plan_start, 'ai_content_generation', '{"enabled": false}'),
  (plan_start, 'portal_integrations', '{"enabled": false}'),
  (plan_start, 'whatsapp_business', '{"enabled": true}'),
  (plan_start, 'api_access', '{"enabled": false}'),
  (plan_start, 'webhook_support', '{"enabled": false}'),
  (plan_start, 'advanced_analytics', '{"enabled": false}'),
  (plan_start, 'data_export', '{"enabled": true}'),
  (plan_start, 'priority_support', '{"enabled": false}'),
  (plan_start, 'custom_reports', '{"enabled": false}');

  -- PRO PLAN FEATURES
  INSERT INTO plan_features (plan_id, feature_key, limit_value) VALUES
  -- Limits
  (plan_pro, 'max_users', '{"max": 10}'),
  (plan_pro, 'max_properties', '{"max": 200}'),
  (plan_pro, 'max_whatsapp_instances', '{"max": 3}'),
  (plan_pro, 'max_landing_pages', '{"max": 20}'),
  (plan_pro, 'max_ai_agents', '{"max": 3}'),
  (plan_pro, 'max_leads', '{"max": 2000}'),
  (plan_pro, 'max_storage_gb', '{"max": 20}'),
  -- Features
  (plan_pro, 'crm_advanced', '{"enabled": true}'),
  (plan_pro, 'lead_scoring', '{"enabled": true}'),
  (plan_pro, 'automation_workflows', '{"enabled": true}'),
  (plan_pro, 'ai_landing_pages', '{"enabled": true}'),
  (plan_pro, 'email_campaigns', '{"enabled": true}'),
  (plan_pro, 'custom_domain', '{"enabled": true}'),
  (plan_pro, 'white_label', '{"enabled": false}'),
  (plan_pro, 'ai_agents', '{"enabled": true}'),
  (plan_pro, 'ai_chatbot', '{"enabled": true}'),
  (plan_pro, 'ai_content_generation', '{"enabled": true}'),
  (plan_pro, 'portal_integrations', '{"enabled": true}'),
  (plan_pro, 'whatsapp_business', '{"enabled": true}'),
  (plan_pro, 'api_access', '{"enabled": true}'),
  (plan_pro, 'webhook_support', '{"enabled": true}'),
  (plan_pro, 'advanced_analytics', '{"enabled": true}'),
  (plan_pro, 'data_export', '{"enabled": true}'),
  (plan_pro, 'priority_support', '{"enabled": false}'),
  (plan_pro, 'custom_reports', '{"enabled": true}');

  -- ENTERPRISE PLAN FEATURES
  INSERT INTO plan_features (plan_id, feature_key, limit_value) VALUES
  -- Limits
  (plan_enterprise, 'max_users', '{"max": 50}'),
  (plan_enterprise, 'max_properties', '{"unlimited": true}'),
  (plan_enterprise, 'max_whatsapp_instances', '{"max": 10}'),
  (plan_enterprise, 'max_landing_pages', '{"unlimited": true}'),
  (plan_enterprise, 'max_ai_agents', '{"max": 10}'),
  (plan_enterprise, 'max_leads', '{"unlimited": true}'),
  (plan_enterprise, 'max_storage_gb', '{"max": 100}'),
  -- Features (All enabled)
  (plan_enterprise, 'crm_advanced', '{"enabled": true}'),
  (plan_enterprise, 'lead_scoring', '{"enabled": true}'),
  (plan_enterprise, 'automation_workflows', '{"enabled": true}'),
  (plan_enterprise, 'ai_landing_pages', '{"enabled": true}'),
  (plan_enterprise, 'email_campaigns', '{"enabled": true}'),
  (plan_enterprise, 'custom_domain', '{"enabled": true}'),
  (plan_enterprise, 'white_label', '{"enabled": true}'),
  (plan_enterprise, 'ai_agents', '{"enabled": true}'),
  (plan_enterprise, 'ai_chatbot', '{"enabled": true}'),
  (plan_enterprise, 'ai_content_generation', '{"enabled": true}'),
  (plan_enterprise, 'portal_integrations', '{"enabled": true}'),
  (plan_enterprise, 'whatsapp_business', '{"enabled": true}'),
  (plan_enterprise, 'api_access', '{"enabled": true}'),
  (plan_enterprise, 'webhook_support', '{"enabled": true}'),
  (plan_enterprise, 'advanced_analytics', '{"enabled": true}'),
  (plan_enterprise, 'data_export', '{"enabled": true}'),
  (plan_enterprise, 'priority_support', '{"enabled": true}'),
  (plan_enterprise, 'custom_reports', '{"enabled": true}');
END $$;

-- ============================================
-- 10. MIGRATE EXISTING TENANTS
-- ============================================

-- Update existing tenants to use new plan system
UPDATE tenants t
SET plan_id = (
  SELECT id FROM subscription_plans 
  WHERE LOWER(slug) = LOWER(t.plan)
),
plan_started_at = t.created_at
WHERE t.plan_id IS NULL AND t.plan IS NOT NULL;

-- Set default plan for tenants without a plan
UPDATE tenants t
SET plan_id = (SELECT id FROM subscription_plans WHERE slug = 'start' LIMIT 1),
    plan_started_at = NOW()
WHERE t.plan_id IS NULL;

-- ============================================
-- 11. COMMENTS
-- ============================================

COMMENT ON TABLE subscription_plans IS 'Subscription plans with pricing and configuration';
COMMENT ON TABLE feature_categories IS 'Categories for organizing features in the UI';
COMMENT ON TABLE feature_definitions IS 'Master list of all available features and their types';
COMMENT ON TABLE plan_features IS 'Feature limits and permissions for each plan';

COMMENT ON COLUMN plan_features.limit_value IS 'JSONB value: {enabled: bool} or {max: number} or {unlimited: true}';
