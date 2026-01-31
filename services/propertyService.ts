import { supabase, getCurrentTenantId } from './supabase';
import { Property, PropertyType } from '../types';

/**
 * Property Service - Database operations for properties
 */

// Get all properties for current tenant
export const getProperties = async (filters?: {
  type?: PropertyType;
  status?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
}): Promise<Property[]> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      console.error('No tenant ID found');
      return [];
    }

    let query = supabase
      .from('properties')
      .select('*, rural_property_details(*)')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    // Apply filters
    if (filters?.type) {
      query = query.eq('type', filters.type);
    }
    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.city) {
      query = query.ilike('city', `%${filters.city}%`);
    }
    if (filters?.minPrice) {
      query = query.gte('price', filters.minPrice);
    }
    if (filters?.maxPrice) {
      query = query.lte('price', filters.maxPrice);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching properties:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getProperties:', error);
    return [];
  }
};

// Get single property by ID
export const getPropertyById = async (id: string): Promise<Property | null> => {
  try {
    const { data, error } = await supabase
      .from('properties')
      .select('*, rural_property_details(*)')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching property:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getPropertyById:', error);
    return null;
  }
};

// Create new property
export const createProperty = async (property: Partial<Property>): Promise<Property | null> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      throw new Error('No tenant ID found');
    }

    const { data, error } = await supabase
      .from('properties')
      .insert({
        ...property,
        tenant_id: tenantId,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating property:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in createProperty:', error);
    return null;
  }
};

// Update property
export const updateProperty = async (id: string, updates: Partial<Property>): Promise<Property | null> => {
  try {
    const { data, error } = await supabase
      .from('properties')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating property:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in updateProperty:', error);
    return null;
  }
};

// Soft delete property
export const deleteProperty = async (id: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('properties')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting property:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in deleteProperty:', error);
    return false;
  }
};

// Search properties (full-text search)
export const searchProperties = async (searchTerm: string): Promise<Property[]> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return [];
    }

    // Use the search function from database
    const { data, error } = await supabase
      .rpc('search_properties', {
        search_query: searchTerm,
        tenant_uuid: tenantId,
      });

    if (error) {
      console.error('Error searching properties:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in searchProperties:', error);
    return [];
  }
};

// Increment property views
export const incrementPropertyViews = async (propertyId: string): Promise<void> => {
  try {
    await supabase.rpc('increment_property_views', {
      property_uuid: propertyId,
    });
  } catch (error) {
    console.error('Error incrementing views:', error);
  }
};

// Get property statistics
export const getPropertyStats = async () => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return null;
    }

    const { data, error } = await supabase
      .from('properties')
      .select('status, type')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null);

    if (error) {
      console.error('Error fetching stats:', error);
      return null;
    }

    // Calculate stats
    const stats = {
      total: data.length,
      available: data.filter(p => p.status === 'AVAILABLE').length,
      sold: data.filter(p => p.status === 'SOLD').length,
      reserved: data.filter(p => p.status === 'RESERVED').length,
      rural: data.filter(p => p.type === 'RURAL').length,
      urban: data.filter(p => p.type === 'URBAN').length,
    };

    return stats;
  } catch (error) {
    console.error('Error in getPropertyStats:', error);
    return null;
  }
};
