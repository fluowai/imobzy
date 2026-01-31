import { supabase, getCurrentTenantId } from './supabase';

/**
 * Dashboard Service - Analytics and metrics
 */

export interface DashboardMetrics {
  total_properties: number;
  active_properties: number;
  sold_properties: number;
  total_leads: number;
  new_leads: number;
  qualified_leads: number;
  total_appointments: number;
  upcoming_appointments: number;
  avg_property_price: number;
  total_property_value: number;
}

// Get dashboard metrics
export const getDashboardMetrics = async (): Promise<DashboardMetrics | null> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return null;
    }

    const { data, error } = await supabase
      .rpc('get_dashboard_metrics', {
        tenant_uuid: tenantId,
      });

    if (error) {
      console.error('Error fetching dashboard metrics:', error);
      
      // Fallback: calculate manually
      return await calculateMetricsManually(tenantId);
    }

    return data?.[0] || null;
  } catch (error) {
    console.error('Error in getDashboardMetrics:', error);
    return null;
  }
};

// Fallback: Calculate metrics manually if RPC function doesn't exist yet
const calculateMetricsManually = async (tenantId: string): Promise<DashboardMetrics> => {
  try {
    // Get properties
    const { data: properties } = await supabase
      .from('properties')
      .select('status, price')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null);

    // Get leads
    const { data: leads } = await supabase
      .from('leads')
      .select('status, is_qualified')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null);

    // Get appointments
    const { data: appointments } = await supabase
      .from('appointments')
      .select('status, start_time')
      .eq('tenant_id', tenantId);

    const now = new Date();
    const activeProperties = properties?.filter(p => p.status === 'AVAILABLE') || [];
    const soldProperties = properties?.filter(p => p.status === 'SOLD') || [];
    const newLeads = leads?.filter(l => l.status === 'NEW') || [];
    const qualifiedLeads = leads?.filter(l => l.is_qualified) || [];
    const upcomingAppointments = appointments?.filter(a => 
      a.status === 'SCHEDULED' && new Date(a.start_time) > now
    ) || [];

    const totalValue = activeProperties.reduce((sum, p) => sum + (p.price || 0), 0);
    const avgPrice = activeProperties.length > 0 ? totalValue / activeProperties.length : 0;

    return {
      total_properties: properties?.length || 0,
      active_properties: activeProperties.length,
      sold_properties: soldProperties.length,
      total_leads: leads?.length || 0,
      new_leads: newLeads.length,
      qualified_leads: qualifiedLeads.length,
      total_appointments: appointments?.length || 0,
      upcoming_appointments: upcomingAppointments.length,
      avg_property_price: avgPrice,
      total_property_value: totalValue,
    };
  } catch (error) {
    console.error('Error calculating metrics manually:', error);
    return {
      total_properties: 0,
      active_properties: 0,
      sold_properties: 0,
      total_leads: 0,
      new_leads: 0,
      qualified_leads: 0,
      total_appointments: 0,
      upcoming_appointments: 0,
      avg_property_price: 0,
      total_property_value: 0,
    };
  }
};

// Get recent activities
export const getRecentActivities = async (limit: number = 10) => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return [];
    }

    const { data, error } = await supabase
      .from('lead_activities')
      .select('*, leads(name)')
      .eq('tenant_id', tenantId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching activities:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getRecentActivities:', error);
    return [];
  }
};

// Get analytics events
export const getAnalyticsEvents = async (filters?: {
  event_name?: string;
  start_date?: string;
  end_date?: string;
  limit?: number;
}) => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return [];
    }

    let query = supabase
      .from('analytics_events')
      .select('*')
      .eq('tenant_id', tenantId)
      .order('created_at', { ascending: false });

    if (filters?.event_name) {
      query = query.eq('event_name', filters.event_name);
    }
    if (filters?.start_date) {
      query = query.gte('created_at', filters.start_date);
    }
    if (filters?.end_date) {
      query = query.lte('created_at', filters.end_date);
    }
    if (filters?.limit) {
      query = query.limit(filters.limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching analytics events:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getAnalyticsEvents:', error);
    return [];
  }
};

// Track custom event
export const trackEvent = async (eventData: {
  event_name: string;
  event_category?: string;
  property_id?: string;
  lead_id?: string;
  landing_page_id?: string;
  event_data?: any;
}) => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return;
    }

    await supabase
      .from('analytics_events')
      .insert({
        ...eventData,
        tenant_id: tenantId,
      });
  } catch (error) {
    console.error('Error tracking event:', error);
  }
};
