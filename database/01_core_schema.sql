-- ============================================
-- IMOBZY DATABASE SCHEMA
-- Supabase/PostgreSQL Implementation
-- Version: 1.0.0
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For similarity search
CREATE EXTENSION IF NOT EXISTS "postgis"; -- For geolocation

-- ============================================
-- 1. MULTI-TENANCY & AUTHENTICATION
-- ============================================

-- Tenants Table
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  subdomain VARCHAR(100) UNIQUE NOT NULL,
  plan VARCHAR(50) NOT NULL DEFAULT 'START' CHECK (plan IN ('START', 'PRO', 'ENTERPRISE')),
  profile VARCHAR(50) NOT NULL DEFAULT 'TRADITIONAL' CHECK (profile IN ('TRADITIONAL', 'RURAL')),
  logo_url TEXT,
  settings JSONB DEFAULT '{}',
  
  -- Subscription
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255),
  subscription_status VARCHAR(50) DEFAULT 'active',
  trial_ends_at TIMESTAMPTZ,
  
  -- Limits
  max_users INT DEFAULT 3,
  max_properties INT DEFAULT 50,
  max_whatsapp_instances INT DEFAULT 1,
  
  -- Audit
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_tenants_subdomain ON tenants(subdomain);
CREATE INDEX idx_tenants_plan ON tenants(plan);
CREATE INDEX idx_tenants_active ON tenants(deleted_at) WHERE deleted_at IS NULL;

-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Auth (Supabase Auth integration)
  auth_id UUID UNIQUE,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  
  -- Role & Permissions
  role VARCHAR(50) NOT NULL DEFAULT 'BROKER' CHECK (role IN ('SUPER_ADMIN', 'OWNER', 'MANAGER', 'BROKER', 'MARKETING')),
  permissions JSONB DEFAULT '[]',
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  last_login_at TIMESTAMPTZ,
  
  -- Audit
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_users_tenant ON users(tenant_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_active ON users(is_active);

-- ============================================
-- 2. PROPERTY MANAGEMENT
-- ============================================

-- Properties Table
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Basic Info
  title VARCHAR(500) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL CHECK (type IN ('RURAL', 'URBAN', 'DEVELOPMENT')),
  status VARCHAR(50) DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'RESERVED', 'SOLD', 'CAPTURING')),
  
  -- Location
  address TEXT,
  city VARCHAR(255),
  state VARCHAR(2),
  neighborhood VARCHAR(255),
  zip_code VARCHAR(20),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  
  -- Pricing
  price DECIMAL(15, 2) NOT NULL,
  price_per_unit DECIMAL(15, 2),
  condominium_fee DECIMAL(10, 2),
  iptu DECIMAL(10, 2),
  
  -- Area
  total_area DECIMAL(12, 2) NOT NULL,
  built_area DECIMAL(12, 2),
  area_unit VARCHAR(20) DEFAULT 'm²',
  
  -- Features
  bedrooms INT,
  bathrooms INT,
  suites INT,
  parking_spaces INT,
  
  -- Media
  images JSONB DEFAULT '[]',
  videos JSONB DEFAULT '[]',
  virtual_tour_url TEXT,
  
  -- SEO
  slug VARCHAR(500) UNIQUE,
  meta_title VARCHAR(255),
  meta_description TEXT,
  keywords TEXT[],
  
  -- Visibility
  is_published BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  
  -- Owner
  owner_id UUID REFERENCES users(id),
  broker_id UUID REFERENCES users(id),
  
  -- Metrics
  views_count INT DEFAULT 0,
  leads_count INT DEFAULT 0,
  
  -- Audit
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_properties_tenant ON properties(tenant_id);
CREATE INDEX idx_properties_type ON properties(type);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_slug ON properties(slug);
CREATE INDEX idx_properties_published ON properties(is_published);
CREATE INDEX idx_properties_tenant_status ON properties(tenant_id, status);

-- Rural Property Details
CREATE TABLE rural_property_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID UNIQUE NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  
  -- Classification
  classification VARCHAR(100),
  
  -- Areas (hectares)
  cultivable_area DECIMAL(12, 2),
  pasture_area DECIMAL(12, 2),
  reserve_area DECIMAL(12, 2),
  app_area DECIMAL(12, 2),
  
  -- Terrain
  topography VARCHAR(50) CHECK (topography IN ('PLANA', 'ONDULADA', 'LEVE_ONDULADA', 'MONTANHOSA')),
  soil_type VARCHAR(255),
  altitude INT,
  rainfall_index INT,
  
  -- Infrastructure
  infrastructure JSONB DEFAULT '[]',
  water_resources JSONB DEFAULT '[]',
  
  -- Livestock
  livestock_type VARCHAR(100),
  livestock_heads INT,
  capacity_ua DECIMAL(10, 2),
  
  -- Agriculture
  cultures TEXT[],
  is_mechanizable BOOLEAN DEFAULT false,
  is_irrigated BOOLEAN DEFAULT false,
  
  -- Documentation
  matricula VARCHAR(100),
  car_number VARCHAR(100),
  ccir_number VARCHAR(100),
  itr_number VARCHAR(100),
  nirf_number VARCHAR(100),
  is_georeferenced BOOLEAN DEFAULT false,
  incra_code VARCHAR(100),
  
  -- Commercialization
  value_per_hectare DECIMAL(15, 2),
  porteira_fechada BOOLEAN DEFAULT false,
  allows_lease BOOLEAN DEFAULT false,
  
  -- Enrichment
  enrichment_data JSONB DEFAULT '{}',
  last_enriched_at TIMESTAMPTZ,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_rural_details_property ON rural_property_details(property_id);
CREATE INDEX idx_rural_details_classification ON rural_property_details(classification);

-- ============================================
-- 3. CRM & LEADS
-- ============================================

-- Leads Table
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Contact Info
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  cpf_cnpj VARCHAR(20),
  
  -- Status
  status VARCHAR(50) DEFAULT 'NEW' CHECK (status IN ('NEW', 'QUALIFICATION', 'VISIT', 'PROPOSAL', 'CLOSED_WON', 'CLOSED_LOST')),
  stage VARCHAR(50),
  score INT DEFAULT 0,
  
  -- Assignment
  assigned_to_id UUID REFERENCES users(id),
  
  -- Interest
  interested_property_id UUID REFERENCES properties(id),
  budget_min DECIMAL(15, 2),
  budget_max DECIMAL(15, 2),
  preferred_locations TEXT[],
  
  -- Source
  source VARCHAR(100),
  source_detail VARCHAR(255),
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  
  -- Qualification
  is_qualified BOOLEAN DEFAULT false,
  qualification_notes TEXT,
  
  -- Communication
  last_contact_at TIMESTAMPTZ,
  next_followup_at TIMESTAMPTZ,
  
  -- Metadata
  custom_fields JSONB DEFAULT '{}',
  tags TEXT[],
  
  -- Audit
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_leads_tenant ON leads(tenant_id);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_assigned_to ON leads(assigned_to_id);
CREATE INDEX idx_leads_property ON leads(interested_property_id);
CREATE INDEX idx_leads_source ON leads(source);
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_phone ON leads(phone);
CREATE INDEX idx_leads_tenant_status ON leads(tenant_id, status);

-- Lead Activities
CREATE TABLE lead_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  
  -- Activity
  type VARCHAR(50) NOT NULL CHECK (type IN ('CALL', 'EMAIL', 'WHATSAPP', 'VISIT', 'NOTE', 'STATUS_CHANGE')),
  subject VARCHAR(255),
  description TEXT,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_activities_lead ON lead_activities(lead_id);
CREATE INDEX idx_activities_type ON lead_activities(type);
CREATE INDEX idx_activities_created ON lead_activities(created_at DESC);

-- ============================================
-- 4. LANDING PAGES
-- ============================================

-- Landing Pages Table
CREATE TABLE landing_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
  
  -- Basic Info
  title VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE NOT NULL,
  
  -- Content (AI-generated)
  hero_headline VARCHAR(500),
  hero_subheadline TEXT,
  hero_cta VARCHAR(100),
  description_intro TEXT,
  description_story TEXT,
  description_conclusion TEXT,
  features JSONB DEFAULT '[]',
  benefits TEXT[],
  
  -- SEO
  meta_title VARCHAR(255),
  meta_description TEXT,
  keywords TEXT[],
  
  -- Design
  template VARCHAR(100) DEFAULT 'PropertyShowcase',
  color_scheme JSONB DEFAULT '{}',
  custom_css TEXT,
  
  -- AI Generation
  generated_by_ai BOOLEAN DEFAULT false,
  ai_model VARCHAR(100),
  generation_prompt TEXT,
  generated_at TIMESTAMPTZ,
  
  -- Status
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  
  -- Analytics
  views_count INT DEFAULT 0,
  unique_visitors INT DEFAULT 0,
  leads_generated INT DEFAULT 0,
  conversion_rate DECIMAL(5, 2) DEFAULT 0,
  
  -- Audit
  created_by_id UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_landing_pages_tenant ON landing_pages(tenant_id);
CREATE INDEX idx_landing_pages_property ON landing_pages(property_id);
CREATE INDEX idx_landing_pages_slug ON landing_pages(slug);
CREATE INDEX idx_landing_pages_published ON landing_pages(is_published);

-- Landing Page Analytics
CREATE TABLE landing_page_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  landing_page_id UUID NOT NULL REFERENCES landing_pages(id) ON DELETE CASCADE,
  
  -- Visitor
  visitor_id VARCHAR(255),
  session_id VARCHAR(255),
  
  -- Event
  event_type VARCHAR(50) NOT NULL CHECK (event_type IN ('VIEW', 'CLICK_CTA', 'FORM_SUBMIT', 'SHARE')),
  event_data JSONB DEFAULT '{}',
  
  -- Context
  referrer TEXT,
  user_agent TEXT,
  ip_address INET,
  country VARCHAR(2),
  city VARCHAR(255),
  
  -- Device
  device_type VARCHAR(50),
  browser VARCHAR(100),
  os VARCHAR(100),
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_lp_analytics_page ON landing_page_analytics(landing_page_id);
CREATE INDEX idx_lp_analytics_event ON landing_page_analytics(event_type);
CREATE INDEX idx_lp_analytics_created ON landing_page_analytics(created_at DESC);

-- Continue in next file (part 2)...
