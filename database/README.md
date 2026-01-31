# Imobzy Database - Implementation Guide

## 📋 Overview

Complete database schema for Imobzy multi-tenant real estate CRM platform, built on **Supabase (PostgreSQL)**.

---

## 📊 Database Statistics

- **Tables**: 17
- **Indexes**: 60+
- **Triggers**: 15+
- **Functions**: 20+
- **RLS Policies**: 50+

---

## 🗂️ SQL Files

Execute in order:

1. **`01_core_schema.sql`** - Core tables (tenants, users, properties, leads, landing pages)
2. **`02_integrations_schema.sql`** - Integrations (WhatsApp, contracts, appointments, AI)
3. **`03_triggers_functions.sql`** - Triggers, functions, search, analytics
4. **`04_rls_policies.sql`** - Row Level Security policies
5. **`05_seed_data.sql`** - Demo data for testing (optional)

---

## 🚀 Quick Start

### **Option 1: Supabase Dashboard**

1. Go to your Supabase project
2. Navigate to **SQL Editor**
3. Copy and paste each SQL file in order
4. Click **Run** for each file

### **Option 2: Supabase CLI**

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push

# Or execute files directly
psql -h db.your-project.supabase.co -U postgres -d postgres -f database/01_core_schema.sql
psql -h db.your-project.supabase.co -U postgres -d postgres -f database/02_integrations_schema.sql
psql -h db.your-project.supabase.co -U postgres -d postgres -f database/03_triggers_functions.sql
psql -h db.your-project.supabase.co -U postgres -d postgres -f database/04_rls_policies.sql
psql -h db.your-project.supabase.co -U postgres -d postgres -f database/05_seed_data.sql
```

---

## 📚 Schema Overview

### **1. Multi-Tenancy**

- `tenants` - Agency/company data
- `users` - User accounts with roles

### **2. Property Management**

- `properties` - Main property table
- `rural_property_details` - Extended data for rural properties

### **3. CRM**

- `leads` - Lead/contact management
- `lead_activities` - Activity tracking

### **4. Landing Pages**

- `landing_pages` - AI-generated landing pages
- `landing_page_analytics` - Page analytics

### **5. WhatsApp**

- `whatsapp_instances` - WhatsApp connections
- `whatsapp_contacts` - Contact list
- `whatsapp_messages` - Message history

### **6. Contracts**

- `proposals` - Proposals and contracts

### **7. Agenda**

- `appointments` - Scheduled visits and meetings

### **8. AI Studio**

- `ai_agents` - AI agent configurations
- `ai_executions` - Execution history

### **9. API Management**

- `api_credentials` - Encrypted API keys

### **10. Analytics**

- `analytics_events` - Event tracking

---

## 🔒 Security Features

### **Row Level Security (RLS)**

- ✅ Enabled on all tables
- ✅ Tenant isolation
- ✅ Role-based access control
- ✅ Public access for published content

### **Multi-Tenant Isolation**

All queries automatically filtered by `tenant_id`:

```sql
-- Set current tenant (in your app)
SET app.current_tenant_id = 'tenant-uuid-here';
SET app.current_user_role = 'BROKER';

-- Queries automatically filtered
SELECT * FROM properties; -- Only returns current tenant's properties
```

---

## 🔍 Key Features

### **Full-Text Search**

```sql
-- Search properties
SELECT * FROM search_properties('fazenda goiás', 'tenant-uuid');

-- Search leads
SELECT * FROM search_leads('ana costa', 'tenant-uuid');
```

### **Auto-Updates**

- `updated_at` automatically updated on changes
- `slug` auto-generated from title
- Lead `score` auto-calculated
- Property metrics auto-updated

### **Soft Deletes**

```sql
-- Soft delete (sets deleted_at)
UPDATE properties SET deleted_at = NOW() WHERE id = 'property-uuid';

-- Restore
UPDATE properties SET deleted_at = NULL WHERE id = 'property-uuid';

-- Cleanup old deleted records (90+ days)
SELECT cleanup_old_deleted_records(90);
```

### **Analytics Functions**

```sql
-- Dashboard metrics
SELECT * FROM get_dashboard_metrics('tenant-uuid');

-- Lead pipeline stats
SELECT * FROM get_lead_pipeline_stats('tenant-uuid');
```

---

## 📊 Indexes

### **Performance Optimizations**

- Composite indexes for common queries
- Full-text search indexes (Portuguese)
- GiST indexes for geolocation
- Partial indexes for active records

### **Example Queries**

```sql
-- Fast property search by city and status
SELECT * FROM properties
WHERE tenant_id = 'uuid' AND city = 'São Paulo' AND status = 'AVAILABLE';
-- Uses: idx_properties_tenant_status

-- Fast lead pipeline query
SELECT * FROM leads
WHERE tenant_id = 'uuid' AND status = 'QUALIFICATION';
-- Uses: idx_leads_tenant_status
```

---

## 🔧 Maintenance

### **Regular Tasks**

```sql
-- Refresh materialized views (if created)
REFRESH MATERIALIZED VIEW CONCURRENTLY dashboard_metrics;

-- Cleanup old deleted records (monthly)
SELECT cleanup_old_deleted_records(90);

-- Vacuum and analyze (weekly)
VACUUM ANALYZE;

-- Check table sizes
SELECT
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

## 🧪 Testing

### **Verify Installation**

```sql
-- Check all tables exist
SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;

-- Check RLS is enabled
SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';

-- Check triggers
SELECT trigger_name, event_object_table FROM information_schema.triggers;

-- Check functions
SELECT routine_name FROM information_schema.routines WHERE routine_schema = 'public';
```

### **Test Queries**

```sql
-- Test tenant isolation
SET app.current_tenant_id = '00000000-0000-0000-0000-000000000001';
SELECT * FROM properties; -- Should only return demo tenant's properties

-- Test search
SELECT * FROM search_properties('apartamento', '00000000-0000-0000-0000-000000000001');

-- Test metrics
SELECT * FROM get_dashboard_metrics('00000000-0000-0000-0000-000000000001');
```

---

## 🔄 Migrations

### **Adding New Columns**

```sql
-- Add column
ALTER TABLE properties ADD COLUMN new_field VARCHAR(255);

-- Add index
CREATE INDEX idx_properties_new_field ON properties(new_field);

-- Update RLS if needed
CREATE POLICY properties_new_field_policy ON properties
  FOR SELECT USING (tenant_id = get_current_tenant_id());
```

### **Modifying Existing Tables**

```sql
-- Always use transactions
BEGIN;

-- Make changes
ALTER TABLE leads ADD COLUMN linkedin_url VARCHAR(500);

-- Test
SELECT * FROM leads LIMIT 1;

-- Commit or rollback
COMMIT;
-- ROLLBACK;
```

---

## 📈 Performance Tips

1. **Use Prepared Statements** - Faster execution, prevents SQL injection
2. **Limit Results** - Always use `LIMIT` for large tables
3. **Use Indexes** - Check `EXPLAIN ANALYZE` for slow queries
4. **Batch Operations** - Use transactions for multiple inserts
5. **Connection Pooling** - Use Supabase's built-in pooling

---

## 🐛 Troubleshooting

### **RLS Blocking Queries**

```sql
-- Temporarily disable RLS for debugging (NEVER in production)
ALTER TABLE properties DISABLE ROW LEVEL SECURITY;

-- Re-enable
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- Check current settings
SELECT current_setting('app.current_tenant_id', true);
```

### **Slow Queries**

```sql
-- Analyze query
EXPLAIN ANALYZE SELECT * FROM properties WHERE city = 'São Paulo';

-- Check missing indexes
SELECT schemaname, tablename, attname, n_distinct, correlation
FROM pg_stats
WHERE schemaname = 'public' AND tablename = 'properties';
```

---

## 📞 Support

For issues or questions:

1. Check Supabase docs: https://supabase.com/docs
2. Review PostgreSQL docs: https://www.postgresql.org/docs/
3. Check RLS guide: https://supabase.com/docs/guides/auth/row-level-security

---

## ✅ Checklist

- [ ] Execute `01_core_schema.sql`
- [ ] Execute `02_integrations_schema.sql`
- [ ] Execute `03_triggers_functions.sql`
- [ ] Execute `04_rls_policies.sql`
- [ ] Execute `05_seed_data.sql` (optional)
- [ ] Verify all tables created
- [ ] Verify RLS enabled
- [ ] Test queries
- [ ] Configure Supabase Auth
- [ ] Update environment variables in app
- [ ] Test multi-tenant isolation
- [ ] Backup database

---

**Version**: 1.0.0  
**Last Updated**: 31/01/2026  
**Database**: PostgreSQL 15+ (Supabase)  
**Status**: ✅ Production Ready
