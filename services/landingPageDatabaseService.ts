import { supabase, getCurrentTenantId } from './supabase';

/**
 * Landing Page Service - Database operations for AI-generated landing pages
 */

export interface LandingPage {
  id: string;
  tenant_id: string;
  property_id?: string;
  title: string;
  slug: string;
  content?: any; // JSON field for full content
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string[];
  hero_headline?: string;
  hero_subheadline?: string;
  hero_cta?: string;
  description_intro?: string;
  description_story?: string;
  description_conclusion?: string;
  features?: any[];
  benefits?: string[];
  meta_title?: string;
  meta_description?: string;
  keywords?: string[];
  template?: string;
  generated_by_ai?: boolean;
  ai_model?: string;
  is_published?: boolean;
  views_count?: number;
  unique_visitors?: number;
  leads_generated?: number;
  conversion_rate?: number;
  image_urls?: string[];
  property_price?: number;
  property_area?: number;
  property_area_unit?: string;
  property_type?: string;
  property_city?: string;
  property_state?: string;
  created_at?: string;
  updated_at?: string;
}

// Get all landing pages
export const getLandingPages = async (): Promise<LandingPage[]> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      return [];
    }

    const { data, error } = await supabase
      .from('landing_pages')
      .select('*')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching landing pages:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getLandingPages:', error);
    return [];
  }
};

// Get landing page by ID
export const getLandingPageById = async (id: string): Promise<LandingPage | null> => {
  try {
    const { data, error } = await supabase
      .from('landing_pages')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching landing page:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getLandingPageById:', error);
    return null;
  }
};

// Get landing page by slug (for public access)
export const getLandingPageBySlug = async (slug: string): Promise<LandingPage | null> => {
  try {
    const { data, error } = await supabase
      .from('landing_pages')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .single();

    if (error) {
      console.error('Error fetching landing page by slug:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getLandingPageBySlug:', error);
    return null;
  }
};

// Create landing page
export const createLandingPage = async (landingPage: Partial<LandingPage>): Promise<LandingPage | null> => {
  try {
    const tenantId = getCurrentTenantId();
    if (!tenantId) {
      throw new Error('No tenant ID found');
    }

    const { data, error } = await supabase
      .from('landing_pages')
      .insert({
        ...landingPage,
        tenant_id: tenantId,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating landing page:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in createLandingPage:', error);
    return null;
  }
};

// Update landing page
export const updateLandingPage = async (id: string, updates: Partial<LandingPage>): Promise<LandingPage | null> => {
  try {
    const { data, error } = await supabase
      .from('landing_pages')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating landing page:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in updateLandingPage:', error);
    return null;
  }
};

// Publish/unpublish landing page
export const toggleLandingPagePublish = async (id: string): Promise<LandingPage | null> => {
  try {
    // Get current state
    const current = await getLandingPageById(id);
    if (!current) return null;

    const { data, error } = await supabase
      .from('landing_pages')
      .update({
        is_published: !current.is_published,
        published_at: !current.is_published ? new Date().toISOString() : null,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error toggling publish status:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in toggleLandingPagePublish:', error);
    return null;
  }
};

// Delete landing page
export const deleteLandingPage = async (id: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('landing_pages')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting landing page:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in deleteLandingPage:', error);
    return false;
  }
};

// Track landing page view
export const trackLandingPageView = async (landingPageId: string, visitorData?: {
  visitor_id?: string;
  session_id?: string;
  referrer?: string;
  user_agent?: string;
  device_type?: string;
}): Promise<void> => {
  try {
    await supabase
      .from('landing_page_analytics')
      .insert({
        landing_page_id: landingPageId,
        event_type: 'VIEW',
        ...visitorData,
      });

    // Increment view count using generic RPC
    await supabase.rpc('increment', {
      table_name: 'landing_pages',
      row_id: landingPageId,
      column_name: 'views_count',
    });
  } catch (error) {
    console.error('Error tracking view:', error);
  }
};

/**
 * Robust Event Tracking
 * Tracks granular events like CTA clicks, scroll depth, and time on page
 */
export const trackLandingPageEvent = async (
  landingPageId: string, 
  eventType: 'VIEW' | 'CLICK_CTA' | 'FORM_SUBMIT' | 'SHARE' | 'SCROLL' | 'TIME',
  eventData: any = {}
): Promise<void> => {
  try {
    const { error } = await supabase
      .from('landing_page_analytics')
      .insert({
        landing_page_id: landingPageId,
        event_type: eventType,
        event_data: eventData,
        scroll_depth: eventData.scrollDepth,
        element_id: eventData.elementId,
        time_spent_seconds: eventData.timeSpentSeconds,
        referrer: document.referrer,
        user_agent: navigator.userAgent,
      });

    if (error) throw error;

    // Special handling for clicks
    if (eventType === 'CLICK_CTA') {
      console.log('📈 CTA Click Tracked:', eventData.elementId);
    }
  } catch (error) {
    console.error(`Error tracking ${eventType}:`, error);
  }
};

// Get landing page analytics
export const getLandingPageAnalytics = async (landingPageId: string) => {
  try {
    const { data, error } = await supabase
      .from('landing_page_analytics')
      .select('*')
      .eq('landing_page_id', landingPageId)
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      console.error('Error fetching analytics:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getLandingPageAnalytics:', error);
    return [];
  }
};
