// Populate database with seed data
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wgpkazpkuatreindaeuz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndncGthenBrdWF0cmVpbmRhZXV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcxNTg0NTksImV4cCI6MjA4MjczNDQ1OX0.fKzLSFBUALg9ZcgqrhLPcm6x5QFUVG18VXNHjrxupZg';

const supabase = createClient(supabaseUrl, supabaseKey);

const DEMO_TENANT_ID = '00000000-0000-0000-0000-000000000001';

async function seedDatabase() {
  console.log('🌱 Seeding database with demo data...\n');

  try {
    // 1. Create demo tenant
    console.log('1️⃣ Creating demo tenant...');
    const { data: tenant, error: tenantError } = await supabase
      .from('tenants')
      .insert({
        id: DEMO_TENANT_ID,
        name: 'Imobiliária Demo',
        subdomain: 'demo',
        plan: 'PRO',
        profile: 'TRADITIONAL',
        max_users: 10,
        max_properties: 100,
        max_whatsapp_instances: 3,
      })
      .select()
      .single();

    if (tenantError) {
      console.log('⚠️  Tenant might already exist:', tenantError.message);
    } else {
      console.log('✅ Demo tenant created!');
    }

    // 2. Create demo users
    console.log('\n2️⃣ Creating demo users...');
    const users = [
      {
        id: '00000000-0000-0000-0000-000000000011',
        tenant_id: DEMO_TENANT_ID,
        email: 'owner@demo.imobzy.com',
        name: 'João Silva',
        role: 'OWNER',
        is_active: true,
      },
      {
        id: '00000000-0000-0000-0000-000000000012',
        tenant_id: DEMO_TENANT_ID,
        email: 'manager@demo.imobzy.com',
        name: 'Maria Santos',
        role: 'MANAGER',
        is_active: true,
      },
      {
        id: '00000000-0000-0000-0000-000000000013',
        tenant_id: DEMO_TENANT_ID,
        email: 'broker@demo.imobzy.com',
        name: 'Carlos Oliveira',
        role: 'BROKER',
        is_active: true,
      },
    ];

    for (const user of users) {
      const { error } = await supabase.from('users').insert(user);
      if (error) {
        console.log(`⚠️  User ${user.name} might already exist`);
      } else {
        console.log(`✅ User created: ${user.name} (${user.role})`);
      }
    }

    // 3. Create demo properties
    console.log('\n3️⃣ Creating demo properties...');
    const properties = [
      {
        id: '00000000-0000-0000-0000-000000000021',
        tenant_id: DEMO_TENANT_ID,
        title: 'Apartamento Luxo - Jardins',
        description: 'Apartamento de alto padrão com acabamento impecável, localizado no coração dos Jardins.',
        type: 'URBAN',
        status: 'AVAILABLE',
        price: 1500000,
        total_area: 180,
        area_unit: 'm²',
        bedrooms: 3,
        bathrooms: 4,
        suites: 3,
        parking_spaces: 2,
        city: 'São Paulo',
        state: 'SP',
        neighborhood: 'Jardins',
        is_published: true,
        is_featured: true,
        images: JSON.stringify(['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920']),
        slug: 'apartamento-luxo-jardins-sp',
      },
      {
        id: '00000000-0000-0000-0000-000000000022',
        tenant_id: DEMO_TENANT_ID,
        title: 'Fazenda Santa Maria - Pecuária',
        description: 'Fazenda de pecuária com 500 hectares, pasto formado, 3 casas, rio perene.',
        type: 'RURAL',
        status: 'AVAILABLE',
        price: 8000000,
        total_area: 500,
        area_unit: 'hectares',
        city: 'Goiânia',
        state: 'GO',
        is_published: true,
        is_featured: true,
        images: JSON.stringify(['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920']),
        slug: 'fazenda-santa-maria-goiania-go',
      },
    ];

    for (const property of properties) {
      const { error } = await supabase.from('properties').insert(property);
      if (error) {
        console.log(`⚠️  Property might already exist: ${property.title}`);
      } else {
        console.log(`✅ Property created: ${property.title}`);
      }
    }

    // 4. Create demo leads
    console.log('\n4️⃣ Creating demo leads...');
    const leads = [
      {
        id: '00000000-0000-0000-0000-000000000031',
        tenant_id: DEMO_TENANT_ID,
        name: 'Ana Costa',
        email: 'ana.costa@email.com',
        phone: '(11) 98765-4321',
        status: 'NEW',
        source: 'WEBSITE',
        interested_property_id: '00000000-0000-0000-0000-000000000021',
        budget_min: 1200000,
        budget_max: 1800000,
        assigned_to_id: '00000000-0000-0000-0000-000000000013',
      },
      {
        id: '00000000-0000-0000-0000-000000000032',
        tenant_id: DEMO_TENANT_ID,
        name: 'Roberto Almeida',
        email: 'roberto.almeida@email.com',
        phone: '(62) 99876-5432',
        status: 'QUALIFICATION',
        source: 'WHATSAPP',
        interested_property_id: '00000000-0000-0000-0000-000000000022',
        is_qualified: true,
        assigned_to_id: '00000000-0000-0000-0000-000000000013',
      },
    ];

    for (const lead of leads) {
      const { error } = await supabase.from('leads').insert(lead);
      if (error) {
        console.log(`⚠️  Lead might already exist: ${lead.name}`);
      } else {
        console.log(`✅ Lead created: ${lead.name} (${lead.status})`);
      }
    }

    // Summary
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎉 DATABASE SEEDING COMPLETE!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Verify data
    const { data: tenantsCount } = await supabase.from('tenants').select('count');
    const { data: usersCount } = await supabase.from('users').select('count');
    const { data: propertiesCount } = await supabase.from('properties').select('count');
    const { data: leadsCount } = await supabase.from('leads').select('count');

    console.log('📊 Database Summary:');
    console.log(`   ✅ Tenants: ${tenantsCount?.[0]?.count || 0}`);
    console.log(`   ✅ Users: ${usersCount?.[0]?.count || 0}`);
    console.log(`   ✅ Properties: ${propertiesCount?.[0]?.count || 0}`);
    console.log(`   ✅ Leads: ${leadsCount?.[0]?.count || 0}`);
    console.log('');
    console.log('🚀 Ready to use! Access http://localhost:5173');
    console.log('');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
}

seedDatabase();
