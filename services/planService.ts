import { supabase } from './supabase';
import { SubscriptionPlan, PlanFeature, FeatureDefinition, FeatureCategory, PlanFormData, PlanComparison, LimitStatus } from '../types';

/**
 * Get all subscription plans
 */
export async function getPlans(includeInactive = false): Promise<SubscriptionPlan[]> {
  try {
    let query = supabase
      .from('subscription_plans')
      .select(`
        *,
        features:plan_features(*)
      `)
      .order('display_order', { ascending: true });

    if (!includeInactive) {
      query = query.eq('is_active', true);
    }

    const { data, error } = await query;

    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error('Error fetching plans:', error);
    throw new Error('Erro ao buscar planos');
  }
}

/**
 * Get a single plan by ID
 */
export async function getPlanById(id: string): Promise<SubscriptionPlan> {
  try {
    const { data, error } = await supabase
      .from('subscription_plans')
      .select(`
        *,
        features:plan_features(*)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    if (!data) throw new Error('Plano não encontrado');

    return data;
  } catch (error) {
    console.error('Error fetching plan:', error);
    throw new Error('Erro ao buscar plano');
  }
}

/**
 * Get a plan by slug
 */
export async function getPlanBySlug(slug: string): Promise<SubscriptionPlan> {
  try {
    const { data, error } = await supabase
      .from('subscription_plans')
      .select(`
        *,
        features:plan_features(*)
      `)
      .eq('slug', slug)
      .single();

    if (error) throw error;
    if (!data) throw new Error('Plano não encontrado');

    return data;
  } catch (error) {
    console.error('Error fetching plan by slug:', error);
    throw new Error('Erro ao buscar plano');
  }
}

/**
 * Create a new subscription plan
 */
export async function createPlan(formData: PlanFormData): Promise<SubscriptionPlan> {
  try {
    // Validate slug uniqueness
    const { data: existing } = await supabase
      .from('subscription_plans')
      .select('id')
      .eq('slug', formData.slug)
      .maybeSingle();

    if (existing) {
      throw new Error('Já existe um plano com este slug');
    }

    // Create plan
    const { data: plan, error: planError } = await supabase
      .from('subscription_plans')
      .insert({
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        price_monthly: formData.price_monthly,
        price_yearly: formData.price_yearly,
        currency: formData.currency,
        trial_days: formData.trial_days,
        is_featured: formData.is_featured,
        display_order: 999, // Will be updated later if needed
      })
      .select()
      .single();

    if (planError) throw planError;
    if (!plan) throw new Error('Erro ao criar plano');

    // Create plan features
    if (formData.features && Object.keys(formData.features).length > 0) {
      const features = Object.entries(formData.features).map(([key, value]) => ({
        plan_id: plan.id,
        feature_key: key,
        limit_value: value,
      }));

      const { error: featuresError } = await supabase
        .from('plan_features')
        .insert(features);

      if (featuresError) throw featuresError;
    }

    return getPlanById(plan.id);
  } catch (error: any) {
    console.error('Error creating plan:', error);
    throw error;
  }
}

/**
 * Update an existing plan
 */
export async function updatePlan(id: string, formData: Partial<PlanFormData>): Promise<SubscriptionPlan> {
  try {
    const updateData: any = {};

    if (formData.name) updateData.name = formData.name;
    if (formData.slug) {
      // Check slug uniqueness
      const { data: existing } = await supabase
        .from('subscription_plans')
        .select('id')
        .eq('slug', formData.slug)
        .neq('id', id)
        .maybeSingle();

      if (existing) {
        throw new Error('Já existe um plano com este slug');
      }
      updateData.slug = formData.slug;
    }
    if (formData.description !== undefined) updateData.description = formData.description;
    if (formData.price_monthly) updateData.price_monthly = formData.price_monthly;
    if (formData.price_yearly !== undefined) updateData.price_yearly = formData.price_yearly;
    if (formData.currency) updateData.currency = formData.currency;
    if (formData.trial_days !== undefined) updateData.trial_days = formData.trial_days;
    if (formData.is_featured !== undefined) updateData.is_featured = formData.is_featured;

    updateData.updated_at = new Date().toISOString();

    // Update plan
    const { error: planError } = await supabase
      .from('subscription_plans')
      .update(updateData)
      .eq('id', id);

    if (planError) throw planError;

    // Update features if provided
    if (formData.features) {
      // Delete existing features
      await supabase
        .from('plan_features')
        .delete()
        .eq('plan_id', id);

      // Insert new features
      const features = Object.entries(formData.features).map(([key, value]) => ({
        plan_id: id,
        feature_key: key,
        limit_value: value,
      }));

      const { error: featuresError } = await supabase
        .from('plan_features')
        .insert(features);

      if (featuresError) throw featuresError;
    }

    return getPlanById(id);
  } catch (error: any) {
    console.error('Error updating plan:', error);
    throw error;
  }
}

/**
 * Delete a plan
 */
export async function deletePlan(id: string): Promise<void> {
  try {
    // Check if any tenants are using this plan
    const { data: tenants, error: tenantsError } = await supabase
      .from('tenants')
      .select('id')
      .eq('plan_id', id)
      .limit(1);

    if (tenantsError) throw tenantsError;

    if (tenants && tenants.length > 0) {
      throw new Error('Não é possível excluir um plano que está sendo usado por imobiliárias');
    }

    // Delete plan (features will be deleted automatically via CASCADE)
    const { error } = await supabase
      .from('subscription_plans')
      .delete()
      .eq('id', id);

    if (error) throw error;
  } catch (error: any) {
    console.error('Error deleting plan:', error);
    throw error;
  }
}

/**
 * Activate a plan
 */
export async function activatePlan(id: string): Promise<void> {
  try {
    const { error } = await supabase
      .from('subscription_plans')
      .update({ is_active: true, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
  } catch (error) {
    console.error('Error activating plan:', error);
    throw new Error('Erro ao ativar plano');
  }
}

/**
 * Deactivate a plan
 */
export async function deactivatePlan(id: string): Promise<void> {
  try {
    const { error } = await supabase
      .from('subscription_plans')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
  } catch (error) {
    console.error('Error deactivating plan:', error);
    throw new Error('Erro ao desativar plano');
  }
}

/**
 * Get all feature definitions
 */
export async function getFeatureDefinitions(): Promise<FeatureDefinition[]> {
  try {
    const { data, error } = await supabase
      .from('feature_definitions')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error('Error fetching feature definitions:', error);
    throw new Error('Erro ao buscar definições de features');
  }
}

/**
 * Get all feature categories
 */
export async function getFeatureCategories(): Promise<FeatureCategory[]> {
  try {
    const { data, error } = await supabase
      .from('feature_categories')
      .select('*')
      .order('display_order', { ascending: true});

    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error('Error fetching feature categories:', error);
    throw new Error('Erro ao buscar categorias de features');
  }
}

/**
 * Get plan features for a specific plan
 */
export async function getPlanFeatures(planId: string): Promise<PlanFeature[]> {
  try {
    const { data, error } = await supabase
      .from('plan_features')
      .select('*')
      .eq('plan_id', planId);

    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error('Error fetching plan features:', error);
    throw new Error('Erro ao buscar features do plano');
  }
}

/**
 * Set a specific feature for a plan
 */
export async function setPlanFeature(planId: string, featureKey: string, value: any): Promise<void> {
  try {
    const { error } = await supabase
      .from('plan_features')
      .upsert({
        plan_id: planId,
        feature_key: featureKey,
        limit_value: value,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'plan_id,feature_key'
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error setting plan feature:', error);
    throw new Error('Erro ao configurar feature do plano');
  }
}

/**
 * Compare multiple plans
 */
export async function comparePlans(planIds: string[]): Promise<PlanComparison> {
  try {
    const plans = await Promise.all(planIds.map(id => getPlanById(id)));
    const definitions = await getFeatureDefinitions();
    const categories = await getFeatureCategories();

    const categoryMap = new Map(categories.map(c => [c.id, c]));

    const features = definitions.map(def => {
      const values: Record<string, any> = {};

      plans.forEach(plan => {
        const feature = plan.features?.find(f => f.feature_key === def.key);
        values[plan.id] = feature?.limit_value || def.default_value;
      });

      return {
        key: def.key,
        name: def.name,
        category: def.category_id ? categoryMap.get(def.category_id)?.name || 'Outros' : 'Outros',
        values,
      };
    });

    return { plans, features };
  } catch (error) {
    console.error('Error comparing plans:', error);
    throw new Error('Erro ao comparar planos');
  }
}

/**
 * Duplicate a plan
 */
export async function duplicatePlan(id: string, newName: string, newSlug: string): Promise<SubscriptionPlan> {
  try {
    const originalPlan = await getPlanById(id);

    const formData: PlanFormData = {
      name: newName,
      slug: newSlug,
      description: originalPlan.description,
      price_monthly: originalPlan.price_monthly,
      price_yearly: originalPlan.price_yearly,
      currency: originalPlan.currency,
      trial_days: originalPlan.trial_days,
      is_featured: false,
      features: {},
    };

    // Copy features
    if (originalPlan.features) {
      originalPlan.features.forEach(feature => {
        formData.features[feature.feature_key] = feature.limit_value;
      });
    }

    return createPlan(formData);
  } catch (error) {
    console.error('Error duplicating plan:', error);
    throw new Error('Erro ao duplicar plano');
  }
}

/**
 * Get tenant count per plan
 */
export async function getTenantCountByPlan(): Promise<Record<string, number>> {
  try {
    const { data, error } = await supabase
      .from('tenants')
      .select('plan_id')
      .not('plan_id', 'is', null);

    if (error) throw error;

    const counts: Record<string, number> = {};
    data?.forEach(tenant => {
      if (tenant.plan_id) {
        counts[tenant.plan_id] = (counts[tenant.plan_id] || 0) + 1;
      }
    });

    return counts;
  } catch (error) {
    console.error('Error getting tenant count:', error);
    return {};
  }
}
