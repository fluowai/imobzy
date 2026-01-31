import { supabase } from './supabase';
import { LimitStatus } from '../types';

/**
 * Check if a tenant has access to a specific feature
 */
export async function checkFeatureAccess(tenantId: string, featureKey: string): Promise<boolean> {
  try {
    // Get tenant's plan
    const { data: tenant, error: tenantError } = await supabase
      .from('tenants')
      .select('plan_id')
      .eq('id', tenantId)
      .single();

    if (tenantError || !tenant?.plan_id) return false;

    // Get feature configuration for this plan
    const { data: feature, error: featureError } = await supabase
      .from('plan_features')
      .select('limit_value')
      .eq('plan_id', tenant.plan_id)
      .eq('feature_key', featureKey)
      .maybeSingle();

    if (featureError) return false;
    if (!feature) return false;

    // Check if feature is enabled
    return feature.limit_value?.enabled === true;
  } catch (error) {
    console.error('Error checking feature access:', error);
    return false;
  }
}

/**
 * Check if a tenant can perform an action based on limits
 */
export async function checkLimit(tenantId: string, featureKey: string): Promise<LimitStatus> {
  try {
    // Get tenant's plan
    const { data: tenant, error: tenantError } = await supabase
      .from('tenants')
      .select('plan_id')
      .eq('id', tenantId)
      .single();

    if (tenantError || !tenant?.plan_id) {
      return {
        allowed: false,
        current: 0,
        limit: 0,
        remaining: 0,
        feature_key: featureKey,
      };
    }

    // Get feature limit for this plan
    const { data: feature, error: featureError } = await supabase
      .from('plan_features')
      .select('limit_value')
      .eq('plan_id', tenant.plan_id)
      .eq('feature_key', featureKey)
      .maybeSingle();

    if (featureError || !feature) {
      return {
        allowed: false,
        current: 0,
        limit: 0,
        remaining: 0,
        feature_key: featureKey,
      };
    }

    // Check if unlimited
    if (feature.limit_value?.unlimited === true) {
      return {
        allowed: true,
        current: 0,
        limit: 'unlimited',
        remaining: 'unlimited',
        feature_key: featureKey,
      };
    }

    const limit = feature.limit_value?.max || 0;

    // Get current usage
    const current = await getCurrentUsage(tenantId, featureKey);

    return {
      allowed: current < limit,
      current,
      limit,
      remaining: Math.max(0, limit - current),
      feature_key: featureKey,
    };
  } catch (error) {
    console.error('Error checking limit:', error);
    return {
      allowed: false,
      current: 0,
      limit: 0,
      remaining: 0,
      feature_key: featureKey,
    };
  }
}

/**
 * Get current usage for a specific feature
 */
export async function getCurrentUsage(tenantId: string, featureKey: string): Promise<number> {
  try {
    let query;
    let countField = 'id';

    // Map feature keys to database tables
    switch (featureKey) {
      case 'max_users':
        query = supabase
          .from('users')
          .select(countField, { count: 'exact', head: true })
          .eq('tenant_id', tenantId)
          .is('deleted_at', null);
        break;

      case 'max_properties':
        query = supabase
          .from('properties')
          .select(countField, { count: 'exact', head: true })
          .eq('tenant_id', tenantId)
          .is('deleted_at', null);
        break;

      case 'max_whatsapp_instances':
        query = supabase
          .from('whatsapp_instances')
          .select(countField, { count: 'exact', head: true })
          .eq('tenant_id', tenantId)
          .is('deleted_at', null);
        break;

      case 'max_landing_pages':
        query = supabase
          .from('landing_pages')
          .select(countField, { count: 'exact', head: true })
          .eq('tenant_id', tenantId)
          .is('deleted_at', null);
        break;

      case 'max_ai_agents':
        query = supabase
          .from('ai_agents')
          .select(countField, { count: 'exact', head: true })
          .eq('tenant_id', tenantId)
          .eq('is_active', true);
        break;

      case 'max_leads':
        query = supabase
          .from('leads')
          .select(countField, { count: 'exact', head: true })
          .eq('tenant_id', tenantId)
          .is('deleted_at', null);
        break;

      case 'max_storage_gb':
        // This would require calculating total file sizes
        // For now, return 0 (to be implemented)
        return 0;

      default:
        return 0;
    }

    const { count, error } = await query;

    if (error) throw error;

    return count || 0;
  } catch (error) {
    console.error('Error getting current usage:', error);
    return 0;
  }
}

/**
 * Get remaining quota for a feature
 */
export async function getRemainingQuota(tenantId: string, featureKey: string): Promise<number | 'unlimited'> {
  const status = await checkLimit(tenantId, featureKey);
  return status.remaining;
}

/**
 * Get all limits for a tenant
 */
export async function getTenantLimits(tenantId: string): Promise<Record<string, LimitStatus>> {
  const limitKeys = [
    'max_users',
    'max_properties',
    'max_whatsapp_instances',
    'max_landing_pages',
    'max_ai_agents',
    'max_leads',
    'max_storage_gb',
  ];

  const limits: Record<string, LimitStatus> = {};

  await Promise.all(
    limitKeys.map(async (key) => {
      limits[key] = await checkLimit(tenantId, key);
    })
  );

  return limits;
}

/**
 * Get upgrade options when limit is reached
 */
export async function getUpgradeOptions(tenantId: string, featureKey: string): Promise<any[]> {
  try {
    // Get current plan
    const { data: tenant } = await supabase
      .from('tenants')
      .select('plan_id')
      .eq('id', tenantId)
      .single();

    if (!tenant?.plan_id) return [];

    const { data: currentPlan } = await supabase
      .from('subscription_plans')
      .select('price_monthly, display_order')
      .eq('id', tenant.plan_id)
      .single();

    if (!currentPlan) return [];

    // Get plans with higher limits for this feature
    const { data: plans } = await supabase
      .from('subscription_plans')
      .select(`
        *,
        features:plan_features!inner(limit_value)
      `)
      .eq('is_active', true)
      .eq('plan_features.feature_key', featureKey)
      .gt('display_order', currentPlan.display_order)
      .order('display_order', { ascending: true });

    return plans || [];
  } catch (error) {
    console.error('Error getting upgrade options:', error);
    return [];
  }
}

/**
 * Require feature access (throws error if not available)
 */
export async function requireFeature(tenantId: string, featureKey: string): Promise<void> {
  const hasAccess = await checkFeatureAccess(tenantId, featureKey);
  if (!hasAccess) {
    throw new Error(`Feature "${featureKey}" não está disponível no seu plano atual`);
  }
}

/**
 * Require limit availability (throws error if limit exceeded)
 */
export async function requireLimit(tenantId: string, featureKey: string): Promise<void> {
  const status = await checkLimit(tenantId, featureKey);
  if (!status.allowed) {
    throw new Error(`Limite de "${featureKey}" atingido. Máximo: ${status.limit}`);
  }
}
