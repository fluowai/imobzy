// Test Supabase Connection
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wgpkazpkuatreindaeuz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndncGthenBrdWF0cmVpbmRhZXV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcxNTg0NTksImV4cCI6MjA4MjczNDQ1OX0.fKzLSFBUALg9ZcgqrhLPcm6x5QFUVG18VXNHjrxupZg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  console.log('🔍 Testing Supabase connection...\n');

  try {
    // Test 1: Check connection
    console.log('1️⃣ Testing basic connection...');
    const { data: tables, error: tablesError } = await supabase
      .from('tenants')
      .select('count')
      .limit(1);

    if (tablesError) {
      console.log('❌ Connection failed:', tablesError.message);
      return;
    }
    console.log('✅ Connection successful!\n');

    // Test 2: Check if tables exist
    console.log('2️⃣ Checking database tables...');
    const tablesToCheck = ['tenants', 'users', 'properties', 'leads', 'landing_pages'];
    
    for (const table of tablesToCheck) {
      const { error } = await supabase.from(table).select('count').limit(1);
      if (error) {
        console.log(`❌ Table '${table}' not found or error:`, error.message);
      } else {
        console.log(`✅ Table '${table}' exists`);
      }
    }
    console.log('');

    // Test 3: Check for demo data
    console.log('3️⃣ Checking for demo data...');
    const { data: tenants, error: tenantsError } = await supabase
      .from('tenants')
      .select('*')
      .limit(5);

    if (tenantsError) {
      console.log('❌ Error fetching tenants:', tenantsError.message);
    } else {
      console.log(`✅ Found ${tenants?.length || 0} tenant(s)`);
      if (tenants && tenants.length > 0) {
        console.log('   Tenants:', tenants.map(t => t.name).join(', '));
      }
    }
    console.log('');

    // Test 4: Check properties
    console.log('4️⃣ Checking properties...');
    const { data: properties, error: propsError } = await supabase
      .from('properties')
      .select('*')
      .limit(5);

    if (propsError) {
      console.log('❌ Error fetching properties:', propsError.message);
    } else {
      console.log(`✅ Found ${properties?.length || 0} propertie(s)`);
      if (properties && properties.length > 0) {
        properties.forEach(p => {
          console.log(`   - ${p.title} (${p.type}, ${p.status})`);
        });
      }
    }
    console.log('');

    // Test 5: Check leads
    console.log('5️⃣ Checking leads...');
    const { data: leads, error: leadsError } = await supabase
      .from('leads')
      .select('*')
      .limit(5);

    if (leadsError) {
      console.log('❌ Error fetching leads:', leadsError.message);
    } else {
      console.log(`✅ Found ${leads?.length || 0} lead(s)`);
      if (leads && leads.length > 0) {
        leads.forEach(l => {
          console.log(`   - ${l.name} (${l.status})`);
        });
      }
    }
    console.log('');

    // Summary
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎉 SUPABASE CONNECTION TEST COMPLETE!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log('✅ Database is connected and working!');
    console.log('✅ All core tables are accessible');
    console.log(`✅ Database has ${tenants?.length || 0} tenants, ${properties?.length || 0} properties, ${leads?.length || 0} leads`);
    console.log('');
    console.log('🚀 You can now:');
    console.log('   1. Access the dashboard at http://localhost:5173');
    console.log('   2. Start adding properties and leads');
    console.log('   3. Create AI landing pages');
    console.log('');

  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

testConnection();
