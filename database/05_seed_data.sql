-- ============================================
-- IMOBZY DATABASE - SEED DATA
-- Initial data for development and testing
-- ============================================

-- ============================================
-- 1. CREATE DEMO TENANT
-- ============================================

INSERT INTO tenants (id, name, subdomain, plan, profile, max_users, max_properties, max_whatsapp_instances)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Imobiliária Demo',
  'demo',
  'PRO',
  'TRADITIONAL',
  10,
  100,
  3
);

-- ============================================
-- 2. CREATE DEMO USERS
-- ============================================

-- Owner
INSERT INTO users (id, tenant_id, email, name, role, is_active)
VALUES (
  '00000000-0000-0000-0000-000000000011',
  '00000000-0000-0000-0000-000000000001',
  'owner@demo.imobzy.com',
  'João Silva',
  'OWNER',
  true
);

-- Manager
INSERT INTO users (id, tenant_id, email, name, role, is_active)
VALUES (
  '00000000-0000-0000-0000-000000000012',
  '00000000-0000-0000-0000-000000000001',
  'manager@demo.imobzy.com',
  'Maria Santos',
  'MANAGER',
  true
);

-- Broker
INSERT INTO users (id, tenant_id, email, name, role, is_active)
VALUES (
  '00000000-0000-0000-0000-000000000013',
  '00000000-0000-0000-0000-000000000001',
  'broker@demo.imobzy.com',
  'Carlos Oliveira',
  'BROKER',
  true
);

-- ============================================
-- 3. CREATE DEMO PROPERTIES
-- ============================================

-- Urban Property 1
INSERT INTO properties (
  id, tenant_id, title, description, type, status, price, total_area, area_unit,
  bedrooms, bathrooms, suites, parking_spaces,
  city, state, neighborhood,
  is_published, is_featured,
  images, slug
)
VALUES (
  '00000000-0000-0000-0000-000000000021',
  '00000000-0000-0000-0000-000000000001',
  'Apartamento Luxo - Jardins',
  'Apartamento de alto padrão com acabamento impecável, localizado no coração dos Jardins. Vista panorâmica, 3 suítes, sala ampla e 2 vagas de garagem.',
  'URBAN',
  'AVAILABLE',
  1500000.00,
  180.00,
  'm²',
  3,
  4,
  3,
  2,
  'São Paulo',
  'SP',
  'Jardins',
  true,
  true,
  '["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920", "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920"]',
  'apartamento-luxo-jardins-sp'
);

-- Rural Property 1
INSERT INTO properties (
  id, tenant_id, title, description, type, status, price, total_area, area_unit,
  city, state,
  is_published, is_featured,
  images, slug
)
VALUES (
  '00000000-0000-0000-0000-000000000022',
  '00000000-0000-0000-0000-000000000001',
  'Fazenda Santa Maria - Pecuária',
  'Fazenda de pecuária com 500 hectares, pasto formado, 3 casas, rio perene e energia elétrica. Excelente para gado de corte.',
  'RURAL',
  'AVAILABLE',
  8000000.00,
  500.00,
  'hectares',
  'Goiânia',
  'GO',
  true,
  true,
  '["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920", "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920"]',
  'fazenda-santa-maria-goiania-go'
);

-- Add rural details for the farm
INSERT INTO rural_property_details (
  property_id, classification, cultivable_area, pasture_area, topography,
  infrastructure, water_resources, livestock_type, livestock_heads,
  car_number, is_georeferenced
)
VALUES (
  '00000000-0000-0000-0000-000000000022',
  'Fazenda',
  450.00,
  450.00,
  'LEVE_ONDULADA',
  '["Sede", "Curral", "Galpão", "Balança"]',
  '["Rio perene", "Açude"]',
  'Gado de Corte',
  800,
  'GO-1234567-ABCD1234EFGH5678',
  true
);

-- ============================================
-- 4. CREATE DEMO LEADS
-- ============================================

-- Lead 1 - New
INSERT INTO leads (
  id, tenant_id, name, email, phone, status, source,
  interested_property_id, budget_min, budget_max,
  assigned_to_id
)
VALUES (
  '00000000-0000-0000-0000-000000000031',
  '00000000-0000-0000-0000-000000000001',
  'Ana Costa',
  'ana.costa@email.com',
  '(11) 98765-4321',
  'NEW',
  'WEBSITE',
  '00000000-0000-0000-0000-000000000021',
  1200000.00,
  1800000.00,
  '00000000-0000-0000-0000-000000000013'
);

-- Lead 2 - Qualified
INSERT INTO leads (
  id, tenant_id, name, email, phone, status, source,
  interested_property_id, is_qualified,
  assigned_to_id
)
VALUES (
  '00000000-0000-0000-0000-000000000032',
  '00000000-0000-0000-0000-000000000001',
  'Roberto Almeida',
  'roberto.almeida@email.com',
  '(62) 99876-5432',
  'QUALIFICATION',
  'WHATSAPP',
  '00000000-0000-0000-0000-000000000022',
  true,
  '00000000-0000-0000-0000-000000000013'
);

-- ============================================
-- 5. CREATE DEMO APPOINTMENTS
-- ============================================

INSERT INTO appointments (
  tenant_id, title, description, type, lead_id, property_id,
  assigned_to_id, start_time, end_time, status
)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Visita - Apartamento Jardins',
  'Visita agendada com Ana Costa para conhecer o apartamento',
  'VISIT',
  '00000000-0000-0000-0000-000000000031',
  '00000000-0000-0000-0000-000000000021',
  '00000000-0000-0000-0000-000000000013',
  NOW() + INTERVAL '2 days',
  NOW() + INTERVAL '2 days' + INTERVAL '1 hour',
  'SCHEDULED'
);

-- ============================================
-- 6. CREATE DEMO LANDING PAGE
-- ============================================

INSERT INTO landing_pages (
  id, tenant_id, property_id, title, slug,
  hero_headline, hero_subheadline, hero_cta,
  description_intro, description_story, description_conclusion,
  features, benefits,
  meta_title, meta_description, keywords,
  template, generated_by_ai, ai_model, is_published
)
VALUES (
  '00000000-0000-0000-0000-000000000041',
  '00000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000021',
  'Apartamento Luxo nos Jardins - São Paulo',
  'apartamento-luxo-jardins-landing',
  'Viva o Luxo no Coração dos Jardins',
  'Apartamento de alto padrão com vista panorâmica e acabamento impecável',
  'Agendar Visita',
  'Descubra o apartamento dos seus sonhos no bairro mais nobre de São Paulo.',
  'Com 180m² de puro requinte, este apartamento oferece 3 suítes amplas, sala de estar com vista deslumbrante e acabamento de primeira linha. Localizado a poucos metros dos melhores restaurantes, lojas e serviços da cidade.',
  'Não perca esta oportunidade única de morar em um dos endereços mais cobiçados de São Paulo. Agende sua visita hoje mesmo!',
  '[
    {"title": "Localização Premium", "description": "No coração dos Jardins", "icon": "📍"},
    {"title": "Vista Panorâmica", "description": "Vista deslumbrante da cidade", "icon": "🌆"},
    {"title": "Alto Padrão", "description": "Acabamento impecável", "icon": "✨"}
  ]',
  '{"Vista panorâmica", "3 suítes", "2 vagas", "Segurança 24h"}',
  'Apartamento Luxo Jardins SP - 3 Suítes | R$ 1.5M',
  'Apartamento de alto padrão com 180m², 3 suítes e vista panorâmica no coração dos Jardins. Agende sua visita!',
  '{"apartamento jardins", "imovel luxo sp", "apartamento alto padrao"}',
  'PropertyShowcase',
  true,
  'groq',
  true
);

-- ============================================
-- 7. CREATE DEMO AI AGENT
-- ============================================

INSERT INTO ai_agents (
  tenant_id, name, description, type, provider, model,
  system_prompt, user_prompt_template,
  temperature, max_tokens, is_active
)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Descritor de Imóveis',
  'Gera descrições persuasivas para imóveis',
  'PROPERTY_DESCRIPTION',
  'groq',
  'mixtral-8x7b-32768',
  'Você é um especialista em copywriting imobiliário. Crie descrições persuasivas e atraentes.',
  'Crie uma descrição para: {{property_title}}. Tipo: {{property_type}}. Área: {{property_area}}. Localização: {{property_location}}.',
  0.8,
  500,
  true
);

-- ============================================
-- 8. UPDATE STATISTICS
-- ============================================

-- Update property views and leads count
UPDATE properties
SET views_count = 45, leads_count = 1
WHERE id = '00000000-0000-0000-0000-000000000021';

UPDATE properties
SET views_count = 32, leads_count = 1
WHERE id = '00000000-0000-0000-0000-000000000022';

-- Update landing page stats
UPDATE landing_pages
SET views_count = 120, unique_visitors = 85, leads_generated = 3, conversion_rate = 3.53
WHERE id = '00000000-0000-0000-0000-000000000041';

-- ============================================
-- VERIFICATION
-- ============================================

-- Verify tenant
SELECT 'Tenant created:' AS status, name FROM tenants WHERE subdomain = 'demo';

-- Verify users
SELECT 'Users created:' AS status, COUNT(*) AS count FROM users WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

-- Verify properties
SELECT 'Properties created:' AS status, COUNT(*) AS count FROM properties WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

-- Verify leads
SELECT 'Leads created:' AS status, COUNT(*) AS count FROM leads WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

-- Verify appointments
SELECT 'Appointments created:' AS status, COUNT(*) AS count FROM appointments WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

-- Verify landing pages
SELECT 'Landing pages created:' AS status, COUNT(*) AS count FROM landing_pages WHERE tenant_id = '00000000-0000-0000-0000-000000000001';
