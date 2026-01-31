import { supabase } from '../services/supabase';
import { Tenant, TenantFormData } from '../types';

/**
 * Validates Brazilian CNPJ format
 */
export function validateCNPJ(cnpj: string): boolean {
  cnpj = cnpj.replace(/[^\d]/g, '');
  
  if (cnpj.length !== 14) return false;
  if (/^(\d)\1+$/.test(cnpj)) return false;
  
  let size = cnpj.length - 2;
  let numbers = cnpj.substring(0, size);
  const digits = cnpj.substring(size);
  let sum = 0;
  let pos = size - 7;
  
  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  
  let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== parseInt(digits.charAt(0))) return false;
  
  size = size + 1;
  numbers = cnpj.substring(0, size);
  sum = 0;
  pos = size - 7;
  
  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  
  result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  return result === parseInt(digits.charAt(1));
}

/**
 * Validates Brazilian CPF format
 */
export function validateCPF(cpf: string): boolean {
  cpf = cpf.replace(/[^\d]/g, '');
  
  if (cpf.length !== 11) return false;
  if (/^(\d)\1+$/.test(cpf)) return false;
  
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf.charAt(i)) * (10 - i);
  }
  
  let result = 11 - (sum % 11);
  if (result === 10 || result === 11) result = 0;
  if (result !== parseInt(cpf.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf.charAt(i)) * (11 - i);
  }
  
  result = 11 - (sum % 11);
  if (result === 10 || result === 11) result = 0;
  return result === parseInt(cpf.charAt(10));
}

/**
 * Validates CNPJ or CPF
 */
export function validateCNPJorCPF(value: string): boolean {
  const cleaned = value.replace(/[^\d]/g, '');
  if (cleaned.length === 11) return validateCPF(value);
  if (cleaned.length === 14) return validateCNPJ(value);
  return false;
}

/**
 * Validates subdomain format (alphanumeric and hyphens only)
 */
export function validateSubdomain(subdomain: string): boolean {
  const regex = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;
  return regex.test(subdomain) && subdomain.length >= 3 && subdomain.length <= 63;
}

/**
 * Checks if subdomain is available
 */
export async function checkSubdomainAvailability(subdomain: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('tenants')
      .select('id')
      .eq('subdomain', subdomain.toLowerCase())
      .maybeSingle();
    
    if (error) throw error;
    return data === null;
  } catch (error) {
    console.error('Error checking subdomain availability:', error);
    throw new Error('Erro ao verificar disponibilidade do subdomínio');
  }
}

/**
 * Uploads tenant logo to Supabase Storage
 */
export async function uploadTenantLogo(file: File, tenantId: string): Promise<string> {
  try {
    // Validate file
    const maxSize = 2 * 1024 * 1024; // 2MB
    if (file.size > maxSize) {
      throw new Error('Logo deve ter no máximo 2MB');
    }
    
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Formato de logo inválido. Use PNG, JPG ou SVG');
    }
    
    // Generate unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${tenantId}-${Date.now()}.${fileExt}`;
    const filePath = `tenant-logos/${fileName}`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('public')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });
    
    if (error) throw error;
    
    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('public')
      .getPublicUrl(filePath);
    
    return publicUrl;
  } catch (error) {
    console.error('Error uploading logo:', error);
    throw new Error('Erro ao fazer upload do logo');
  }
}

/**
 * Creates a new tenant
 */
export async function createTenant(formData: TenantFormData): Promise<Tenant> {
  try {
    // Validate CNPJ/CPF
    if (!validateCNPJorCPF(formData.cnpj_cpf)) {
      throw new Error('CNPJ ou CPF inválido');
    }
    
    // Validate subdomain format
    if (!validateSubdomain(formData.subdomain)) {
      throw new Error('Subdomínio inválido. Use apenas letras minúsculas, números e hífens');
    }
    
    // Check subdomain availability
    const isAvailable = await checkSubdomainAvailability(formData.subdomain);
    if (!isAvailable) {
      throw new Error('Subdomínio já está em uso');
    }
    
    // Prepare tenant data
    const tenantData: any = {
      name: formData.name,
      subdomain: formData.subdomain.toLowerCase(),
      plan: formData.plan,
      profile: formData.profile,
      cnpj_cpf: formData.cnpj_cpf.replace(/[^\d]/g, ''),
      address_cep: formData.address.cep.replace(/[^\d]/g, ''),
      address_street: formData.address.street,
      address_number: formData.address.number,
      address_complement: formData.address.complement || null,
      address_neighborhood: formData.address.neighborhood,
      address_city: formData.address.city,
      address_state: formData.address.state,
      subscription_status: 'active',
      // Set limits based on plan
      max_users: formData.plan === 'START' ? 3 : formData.plan === 'PRO' ? 10 : 50,
      max_properties: formData.plan === 'START' ? 50 : formData.plan === 'PRO' ? 200 : 999999,
      max_whatsapp_instances: formData.plan === 'START' ? 1 : formData.plan === 'PRO' ? 3 : 10,
    };
    
    // Insert tenant
    const { data: tenant, error: insertError } = await supabase
      .from('tenants')
      .insert(tenantData)
      .select()
      .single();
    
    if (insertError) throw insertError;
    
    // Upload logo if provided
    if (formData.logo && tenant) {
      try {
        const logoUrl = await uploadTenantLogo(formData.logo, tenant.id);
        
        // Update tenant with logo URL
        const { data: updatedTenant, error: updateError } = await supabase
          .from('tenants')
          .update({ logo_url: logoUrl })
          .eq('id', tenant.id)
          .select()
          .single();
        
        if (updateError) throw updateError;
        return mapTenantFromDB(updatedTenant);
      } catch (logoError) {
        console.error('Error uploading logo:', logoError);
        // Continue without logo
        return mapTenantFromDB(tenant);
      }
    }
    
    return mapTenantFromDB(tenant);
  } catch (error: any) {
    console.error('Error creating tenant:', error);
    throw error;
  }
}

/**
 * Gets all tenants
 */
export async function getTenants(): Promise<Tenant[]> {
  try {
    const { data, error } = await supabase
      .from('tenants')
      .select('*')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    return (data || []).map(mapTenantFromDB);
  } catch (error) {
    console.error('Error fetching tenants:', error);
    throw new Error('Erro ao buscar imobiliárias');
  }
}

/**
 * Updates a tenant
 */
export async function updateTenant(id: string, formData: Partial<TenantFormData>): Promise<Tenant> {
  try {
    const updateData: any = {};
    
    if (formData.name) updateData.name = formData.name;
    if (formData.plan) updateData.plan = formData.plan;
    if (formData.profile) updateData.profile = formData.profile;
    
    if (formData.cnpj_cpf) {
      if (!validateCNPJorCPF(formData.cnpj_cpf)) {
        throw new Error('CNPJ ou CPF inválido');
      }
      updateData.cnpj_cpf = formData.cnpj_cpf.replace(/[^\d]/g, '');
    }
    
    if (formData.address) {
      updateData.address_cep = formData.address.cep.replace(/[^\d]/g, '');
      updateData.address_street = formData.address.street;
      updateData.address_number = formData.address.number;
      updateData.address_complement = formData.address.complement || null;
      updateData.address_neighborhood = formData.address.neighborhood;
      updateData.address_city = formData.address.city;
      updateData.address_state = formData.address.state;
    }
    
    const { data, error } = await supabase
      .from('tenants')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    // Handle logo upload if provided
    if (formData.logo) {
      const logoUrl = await uploadTenantLogo(formData.logo, id);
      
      const { data: updatedTenant, error: updateError } = await supabase
        .from('tenants')
        .update({ logo_url: logoUrl })
        .eq('id', id)
        .select()
        .single();
      
      if (updateError) throw updateError;
      return mapTenantFromDB(updatedTenant);
    }
    
    return mapTenantFromDB(data);
  } catch (error) {
    console.error('Error updating tenant:', error);
    throw new Error('Erro ao atualizar imobiliária');
  }
}

/**
 * Maps database tenant to Tenant interface
 */
function mapTenantFromDB(dbTenant: any): Tenant {
  return {
    id: dbTenant.id,
    name: dbTenant.name,
    subdomain: dbTenant.subdomain,
    plan: dbTenant.plan,
    profile: dbTenant.profile,
    logoUrl: dbTenant.logo_url,
    cnpj_cpf: dbTenant.cnpj_cpf,
    address: dbTenant.address_cep ? {
      cep: dbTenant.address_cep,
      street: dbTenant.address_street,
      number: dbTenant.address_number,
      complement: dbTenant.address_complement,
      neighborhood: dbTenant.address_neighborhood,
      city: dbTenant.address_city,
      state: dbTenant.address_state,
    } : undefined,
    stripe_customer_id: dbTenant.stripe_customer_id,
    subscription_status: dbTenant.subscription_status,
    max_users: dbTenant.max_users,
    max_properties: dbTenant.max_properties,
    created_at: dbTenant.created_at,
    updated_at: dbTenant.updated_at,
  };
}
