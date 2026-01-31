-- ============================================
-- IMOBZY DATABASE SCHEMA - PART 2
-- WhatsApp, Contracts, Agenda, AI Studio
-- ============================================

-- ============================================
-- 5. WHATSAPP INTEGRATION
-- ============================================

-- WhatsApp Instances
CREATE TABLE whatsapp_instances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Instance Info
  instance_name VARCHAR(255) NOT NULL,
  instance_id VARCHAR(255) UNIQUE NOT NULL,
  phone_number VARCHAR(50),
  
  -- Status
  status VARCHAR(50) DEFAULT 'disconnected' CHECK (status IN ('connected', 'disconnected', 'qr_code')),
  qr_code TEXT,
  qr_code_expires_at TIMESTAMPTZ,
  
  -- Connection
  webhook_url TEXT,
  api_key TEXT,
  
  -- Settings
  auto_reply_enabled BOOLEAN DEFAULT false,
  auto_reply_message TEXT,
  business_hours JSONB DEFAULT '{}',
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  -- Audit
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_whatsapp_instances_tenant ON whatsapp_instances(tenant_id);
CREATE INDEX idx_whatsapp_instances_status ON whatsapp_instances(status);

-- WhatsApp Contacts
CREATE TABLE whatsapp_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  instance_id UUID NOT NULL REFERENCES whatsapp_instances(id) ON DELETE CASCADE,
  lead_id UUID REFERENCES leads(id),
  
  -- Contact Info
  phone_number VARCHAR(50) NOT NULL,
  name VARCHAR(255),
  profile_pic_url TEXT,
  
  -- Status
  is_blocked BOOLEAN DEFAULT false,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(instance_id, phone_number)
);

CREATE INDEX idx_whatsapp_contacts_tenant ON whatsapp_contacts(tenant_id);
CREATE INDEX idx_whatsapp_contacts_instance ON whatsapp_contacts(instance_id);
CREATE INDEX idx_whatsapp_contacts_lead ON whatsapp_contacts(lead_id);

-- WhatsApp Messages
CREATE TABLE whatsapp_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  instance_id UUID NOT NULL REFERENCES whatsapp_instances(id) ON DELETE CASCADE,
  contact_id UUID NOT NULL REFERENCES whatsapp_contacts(id) ON DELETE CASCADE,
  
  -- Message
  message_id VARCHAR(255) UNIQUE,
  direction VARCHAR(20) NOT NULL CHECK (direction IN ('inbound', 'outbound')),
  type VARCHAR(50) DEFAULT 'text' CHECK (type IN ('text', 'image', 'video', 'audio', 'document')),
  content TEXT,
  media_url TEXT,
  
  -- Status
  status VARCHAR(50) DEFAULT 'sent' CHECK (status IN ('sent', 'delivered', 'read', 'failed')),
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_whatsapp_messages_tenant ON whatsapp_messages(tenant_id);
CREATE INDEX idx_whatsapp_messages_instance ON whatsapp_messages(instance_id);
CREATE INDEX idx_whatsapp_messages_contact ON whatsapp_messages(contact_id);
CREATE INDEX idx_whatsapp_messages_created ON whatsapp_messages(created_at DESC);
CREATE INDEX idx_whatsapp_messages_contact_created ON whatsapp_messages(contact_id, created_at DESC);

-- ============================================
-- 6. CONTRACTS & PROPOSALS
-- ============================================

-- Proposals Table
CREATE TABLE proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  
  -- Proposal Info
  title VARCHAR(500) NOT NULL,
  description TEXT,
  
  -- Financial
  proposed_value DECIMAL(15, 2) NOT NULL,
  payment_terms TEXT,
  
  -- Status
  status VARCHAR(50) DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'SENT', 'VIEWED', 'ACCEPTED', 'REJECTED', 'EXPIRED')),
  
  -- Dates
  sent_at TIMESTAMPTZ,
  viewed_at TIMESTAMPTZ,
  responded_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  
  -- Document
  document_url TEXT,
  template_id UUID,
  
  -- Signature
  is_signed BOOLEAN DEFAULT false,
  signed_at TIMESTAMPTZ,
  signature_data JSONB DEFAULT '{}',
  
  -- Audit
  created_by_id UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_proposals_tenant ON proposals(tenant_id);
CREATE INDEX idx_proposals_lead ON proposals(lead_id);
CREATE INDEX idx_proposals_property ON proposals(property_id);
CREATE INDEX idx_proposals_status ON proposals(status);

-- ============================================
-- 7. AGENDA & APPOINTMENTS
-- ============================================

-- Appointments Table
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Appointment Info
  title VARCHAR(500) NOT NULL,
  description TEXT,
  type VARCHAR(50) DEFAULT 'VISIT' CHECK (type IN ('VISIT', 'MEETING', 'CALL', 'OTHER')),
  
  -- Participants
  lead_id UUID REFERENCES leads(id),
  property_id UUID REFERENCES properties(id),
  assigned_to_id UUID NOT NULL REFERENCES users(id),
  
  -- Schedule
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  timezone VARCHAR(50) DEFAULT 'America/Sao_Paulo',
  
  -- Location
  location TEXT,
  meeting_url TEXT,
  
  -- Status
  status VARCHAR(50) DEFAULT 'SCHEDULED' CHECK (status IN ('SCHEDULED', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW')),
  
  -- Reminders
  reminder_sent BOOLEAN DEFAULT false,
  reminder_sent_at TIMESTAMPTZ,
  
  -- Notes
  notes TEXT,
  outcome TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_appointments_tenant ON appointments(tenant_id);
CREATE INDEX idx_appointments_lead ON appointments(lead_id);
CREATE INDEX idx_appointments_assigned_to ON appointments(assigned_to_id);
CREATE INDEX idx_appointments_start_time ON appointments(start_time);
CREATE INDEX idx_appointments_status ON appointments(status);

-- ============================================
-- 8. AI STUDIO
-- ============================================

-- AI Agents
CREATE TABLE ai_agents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Agent Info
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL,
  
  -- Configuration
  provider VARCHAR(50) NOT NULL CHECK (provider IN ('openai', 'anthropic', 'google', 'groq')),
  model VARCHAR(100) NOT NULL,
  credential_id UUID,
  
  -- Prompt
  system_prompt TEXT,
  user_prompt_template TEXT,
  
  -- Parameters
  temperature DECIMAL(3, 2) DEFAULT 0.7,
  max_tokens INT DEFAULT 1000,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  
  -- Usage Stats
  executions_count INT DEFAULT 0,
  total_tokens_used BIGINT DEFAULT 0,
  
  created_by_id UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ai_agents_tenant ON ai_agents(tenant_id);
CREATE INDEX idx_ai_agents_type ON ai_agents(type);

-- AI Executions
CREATE TABLE ai_executions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  agent_id UUID NOT NULL REFERENCES ai_agents(id) ON DELETE CASCADE,
  
  -- Input/Output
  input_data JSONB NOT NULL,
  output_data JSONB,
  
  -- Execution
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed')),
  error_message TEXT,
  
  -- Metrics
  tokens_used INT,
  execution_time_ms INT,
  cost_usd DECIMAL(10, 6),
  
  -- Context
  triggered_by_id UUID REFERENCES users(id),
  context JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE INDEX idx_ai_executions_tenant ON ai_executions(tenant_id);
CREATE INDEX idx_ai_executions_agent ON ai_executions(agent_id);
CREATE INDEX idx_ai_executions_status ON ai_executions(status);
CREATE INDEX idx_ai_executions_created ON ai_executions(created_at DESC);

-- ============================================
-- 9. API CREDENTIALS
-- ============================================

-- API Credentials
CREATE TABLE api_credentials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Credential Info
  provider VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('llm', 'maps', 'commercial', 'government')),
  name VARCHAR(255) NOT NULL,
  
  -- Key (encrypted)
  api_key_encrypted TEXT NOT NULL,
  
  -- Validation
  is_valid BOOLEAN DEFAULT false,
  last_validated_at TIMESTAMPTZ,
  validation_error TEXT,
  
  -- Usage
  is_active BOOLEAN DEFAULT true,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_api_credentials_tenant ON api_credentials(tenant_id);
CREATE INDEX idx_api_credentials_provider ON api_credentials(provider);

-- ============================================
-- 10. ANALYTICS & METRICS
-- ============================================

-- Analytics Events
CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  
  -- Event
  event_name VARCHAR(100) NOT NULL,
  event_category VARCHAR(50),
  
  -- Context
  user_id UUID REFERENCES users(id),
  session_id VARCHAR(255),
  
  -- Related Entities
  property_id UUID REFERENCES properties(id),
  lead_id UUID REFERENCES leads(id),
  landing_page_id UUID REFERENCES landing_pages(id),
  
  -- Data
  event_data JSONB DEFAULT '{}',
  
  -- Technical
  user_agent TEXT,
  ip_address INET,
  referrer TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_analytics_events_tenant ON analytics_events(tenant_id);
CREATE INDEX idx_analytics_events_name ON analytics_events(event_name);
CREATE INDEX idx_analytics_events_created ON analytics_events(created_at DESC);
CREATE INDEX idx_analytics_events_tenant_created ON analytics_events(tenant_id, created_at DESC);
