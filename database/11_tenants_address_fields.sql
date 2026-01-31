-- ============================================
-- IMOBZY DATABASE MIGRATION
-- Add Address and CNPJ/CPF fields to Tenants Table
-- Version: 11
-- ============================================

-- Add new columns to tenants table
ALTER TABLE tenants 
ADD COLUMN IF NOT EXISTS cnpj_cpf VARCHAR(20),
ADD COLUMN IF NOT EXISTS address_cep VARCHAR(10),
ADD COLUMN IF NOT EXISTS address_street VARCHAR(255),
ADD COLUMN IF NOT EXISTS address_number VARCHAR(20),
ADD COLUMN IF NOT EXISTS address_complement VARCHAR(100),
ADD COLUMN IF NOT EXISTS address_neighborhood VARCHAR(100),
ADD COLUMN IF NOT EXISTS address_city VARCHAR(100),
ADD COLUMN IF NOT EXISTS address_state VARCHAR(2);

-- Create index for CNPJ/CPF lookups
CREATE INDEX IF NOT EXISTS idx_tenants_cnpj_cpf ON tenants(cnpj_cpf);

-- Create index for city lookups (useful for analytics)
CREATE INDEX IF NOT EXISTS idx_tenants_city ON tenants(address_city);

-- Add comment to document the migration
COMMENT ON COLUMN tenants.cnpj_cpf IS 'CNPJ or CPF of the real estate agency (numbers only, no formatting)';
COMMENT ON COLUMN tenants.address_cep IS 'Brazilian postal code (CEP) - numbers only';
COMMENT ON COLUMN tenants.address_street IS 'Street address';
COMMENT ON COLUMN tenants.address_number IS 'Street number';
COMMENT ON COLUMN tenants.address_complement IS 'Address complement (apartment, suite, etc.)';
COMMENT ON COLUMN tenants.address_neighborhood IS 'Neighborhood';
COMMENT ON COLUMN tenants.address_city IS 'City';
COMMENT ON COLUMN tenants.address_state IS 'Brazilian state (2-letter code)';
