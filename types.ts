export enum PropertyType {
  RURAL = 'RURAL',
  URBAN = 'URBAN',
  DEVELOPMENT = 'DEVELOPMENT'
}

export enum AgencyProfile {
  TRADITIONAL = 'TRADITIONAL',
  RURAL = 'RURAL'
}

export enum LeadStatus {
  NEW = 'NEW',
  QUALIFICATION = 'QUALIFICATION',
  VISIT = 'VISIT',
  PROPOSAL = 'PROPOSAL',
  CLOSED_WON = 'CLOSED_WON',
  CLOSED_LOST = 'CLOSED_LOST'
}

export interface TenantAddress {
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
}

export interface TenantFormData {
  // Basic Info
  name: string;
  cnpj_cpf: string;
  
  // Domain
  subdomain: string;
  
  // Address
  address: TenantAddress;
  
  // Plan & Profile
  plan: 'START' | 'PRO' | 'ENTERPRISE';
  profile: 'TRADITIONAL' | 'RURAL';
  
  // Logo
  logo?: File;
}

export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  plan: 'START' | 'PRO' | 'ENTERPRISE';
  profile: AgencyProfile;
  logoUrl?: string;
  cnpj_cpf?: string;
  address?: TenantAddress;
  stripe_customer_id?: string;
  subscription_status?: string;
  max_users?: number;
  max_properties?: number;
  created_at?: string;
  updated_at?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'OWNER' | 'MANAGER' | 'BROKER' | 'MARKETING';
  tenantId: string;
}

export interface RuralDetails {
  classification: string; // Fazenda, Sítio, Haras, etc.
  totalAreaHa: number;
  cultivableAreaHa?: number;
  pastureAreaHa?: number;
  reserveAreaHa?: number;
  appAreaHa?: number;
  topography: 'PLANA' | 'ONDULADA' | 'LEVE_ONDULADA' | 'MONTANHOSA';
  soilType?: string;
  altitude?: number;
  rainfallIndex?: number;
  infrastructure: string[]; // Sede, Curral, Balança, Galpão, etc.
  waterResources: string[]; // Rio, Nascente, Represa, etc.
  livestockInfo?: {
    type: string;
    heads?: number;
    capacityUA?: number;
  };
  agricultureInfo?: {
    cultures: string[];
    mechanizable: boolean;
    irrigated: boolean;
  };
  documentation: {
    matricula: string;
    car: string;
    ccir: string;
    itr: string;
    geo: boolean;
    incra: string;
  };
  commercialization: {
    valuePerHa?: number;
    porteiraFechada: boolean;
    arrendamento: boolean;
  };
}

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  area: number; // Always in standard unit (ha or m2)
  location: string;
  status: 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'CAPTURING';
  thumbnail: string;
  ruralDetails?: RuralDetails;
  urbanFields?: {
    bedrooms: number;
    suites: number;
    vagas: number;
    condoFee: number;
  };
}

export interface Lead {
  id: string;
  tenant_id: string;
  name: string;
  phone: string;
  email: string;
  status: LeadStatus;
  assigned_to_id?: string;
  interested_property_id?: string;
  source: string;
  source_detail?: string;
  last_contact_at?: string;
  is_qualified?: boolean;
  created_at: string;
  updated_at?: string;
  
  // Legacy camelCase fields (keep for compatibility if needed)
  assignedToId?: string;
  interestedPropertyId?: string;
  createdAt?: string;
}

export interface Message {
  id: string;
  content: string;
  sender: 'LEAD' | 'BROKER';
  timestamp: string;
}

export interface Proposal {
  id: string;
  leadId: string;
  propertyId: string;
  title: string;
  status: 'DRAFT' | 'SENT' | 'SIGNED' | 'EXPIRED';
  value: number;
  sentDate?: string;
  signedDate?: string;
}

export interface LeadFormConfig {
  id: string;
  name: string;
  fields: string[];
  conversionRate: number;
  isActive: boolean;
  popupSettings?: {
    trigger: 'EXIT_INTENT' | 'TIME_ON_PAGE';
    delaySeconds?: number;
  };
}

// ============================================
// SUBSCRIPTION PLANS
// ============================================

export type LimitType = 'BOOLEAN' | 'NUMBER' | 'UNLIMITED';

export interface SubscriptionPlan {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price_monthly: number;
  price_yearly?: number;
  currency: string;
  trial_days: number;
  is_active: boolean;
  is_featured: boolean;
  display_order: number;
  features?: PlanFeature[];
  created_at: string;
  updated_at: string;
}

export interface PlanFeature {
  id: string;
  plan_id: string;
  feature_key: string;
  limit_value: {
    enabled?: boolean;
    max?: number;
    unlimited?: boolean;
  };
  created_at: string;
  updated_at: string;
}

export interface FeatureDefinition {
  id: string;
  category_id?: string;
  key: string;
  name: string;
  description?: string;
  limit_type: LimitType;
  default_value: any;
  display_order: number;
  created_at: string;
}

export interface FeatureCategory {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  display_order: number;
  created_at: string;
}

export interface LimitStatus {
  allowed: boolean;
  current: number;
  limit: number | 'unlimited';
  remaining: number | 'unlimited';
  feature_key: string;
}

export interface PlanFormData {
  name: string;
  slug: string;
  description?: string;
  price_monthly: number;
  price_yearly?: number;
  currency: string;
  trial_days: number;
  is_featured: boolean;
  features: Record<string, any>; // featureKey -> value
}

export interface PlanComparison {
  plans: SubscriptionPlan[];
  features: {
    key: string;
    name: string;
    category: string;
    values: Record<string, any>; // planId -> value
  }[];
}
