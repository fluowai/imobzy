import { supabase, getCurrentTenantId } from './supabase';
import { Lead, LeadStatus } from '../types';

/**
 * Lead Service - Database operations for CRM leads
 */

// Get all leads for current tenant
export const getLeads = async (filters?: {
  status?: LeadStatus;
  assignedToId?: string;
  source?: string;
}): Promise<Lead[]> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      console.error('No tenant ID found');
      return [];
    }

    let query = supabase
      .from('leads')
      .select('*')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    // Apply filters
    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.assignedToId) {
      query = query.eq('assigned_to_id', filters.assignedToId);
    }
    if (filters?.source) {
      query = query.eq('source', filters.source);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching leads:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getLeads:', error);
    return [];
  }
};

// Get single lead by ID
export const getLeadById = async (id: string): Promise<Lead | null> => {
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching lead:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getLeadById:', error);
    return null;
  }
};

// Create new lead
export const createLead = async (lead: Partial<Lead>): Promise<Lead | null> => {
  try {
    const finalTenantId = (lead as any).tenant_id || getCurrentTenantId();
    if (!finalTenantId) {
      throw new Error('No tenant ID found for lead creation');
    }

    const { data, error } = await supabase
      .from('leads')
      .insert({
        ...lead,
        tenant_id: finalTenantId,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating lead:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in createLead:', error);
    return null;
  }
};

// Update lead
export const updateLead = async (id: string, updates: Partial<Lead>): Promise<Lead | null> => {
  try {
    const { data, error } = await supabase
      .from('leads')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating lead:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in updateLead:', error);
    return null;
  }
};

// Delete lead (soft delete)
export const deleteLead = async (id: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('leads')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting lead:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in deleteLead:', error);
    return false;
  }
};

// Search leads
export const searchLeads = async (searchTerm: string): Promise<Lead[]> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return [];
    }

    const { data, error } = await supabase
      .rpc('search_leads', {
        search_query: searchTerm,
        tenant_uuid: tenantId,
      });

    if (error) {
      console.error('Error searching leads:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in searchLeads:', error);
    return [];
  }
};

// Get lead pipeline stats
export const getLeadPipelineStats = async () => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return null;
    }

    const { data, error } = await supabase
      .rpc('get_lead_pipeline_stats', {
        tenant_uuid: tenantId,
      });

    if (error) {
      console.error('Error fetching pipeline stats:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getLeadPipelineStats:', error);
    return null;
  }
};

// Add activity to lead
export const addLeadActivity = async (activity: {
  lead_id: string;
  type: string;
  subject?: string;
  description?: string;
  user_id?: string;
}): Promise<boolean> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      throw new Error('No tenant ID found');
    }

    const { error } = await supabase
      .from('lead_activities')
      .insert({
        ...activity,
        tenant_id: tenantId,
      });

    if (error) {
      console.error('Error adding activity:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in addLeadActivity:', error);
    return false;
  }
};

// Get lead activities
export const getLeadActivities = async (leadId: string) => {
  try {
    const { data, error } = await supabase
      .from('lead_activities')
      .select('*')
      .eq('lead_id', leadId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching activities:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getLeadActivities:', error);
    return [];
  }
};

// Get lead statistics
export const getLeadStats = async () => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return null;
    }

    const { data, error } = await supabase
      .from('leads')
      .select('status, is_qualified')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null);

    if (error) {
      console.error('Error fetching stats:', error);
      return null;
    }

    const stats = {
      total: data.length,
      new: data.filter(l => l.status === 'NEW').length,
      qualified: data.filter(l => l.is_qualified).length,
      inProgress: data.filter(l => ['QUALIFICATION', 'VISIT', 'PROPOSAL'].includes(l.status)).length,
      won: data.filter(l => l.status === 'CLOSED_WON').length,
      lost: data.filter(l => l.status === 'CLOSED_LOST').length,
    };

    return stats;
  } catch (error) {
    console.error('Error in getLeadStats:', error);
    return null;
  }
};
