import { supabase, getCurrentTenantId } from './supabase';
import { Lead, LeadStatus } from '../types';
import { updateLead, addLeadActivity } from './leadService';

/**
 * Evolution API Service
 * Handles WhatsApp messaging and automated lead responses
 */

export interface EvolutionInstance {
  id: string;
  tenant_id: string;
  instance_name: string;
  instance_id: string;
  webhook_url: string;
  api_key: string;
  status: 'connected' | 'disconnected' | 'qr_code';
  phone_number?: string;
  profile_picture_url?: string;
}

/**
 * Sends a WhatsApp message via Evolution API
 */
export const sendWhatsAppMessage = async (
  instance: EvolutionInstance,
  number: string,
  message: string
): Promise<boolean> => {
  try {
    // Basic number sanitization (Evolution API usually expects 5511999999999)
    const cleanNumber = number.replace(/\D/g, '');
    
    // Evolution API v2 format
    const response = await fetch(`${instance.webhook_url}/message/sendText/${instance.instance_id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': instance.api_key
      },
      body: JSON.stringify({
        number: cleanNumber,
        text: message,
        linkPreview: true
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Evolution API error:', errorData);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in sendWhatsAppMessage:', error);
    return false;
  }
};

/**
 * Core Automation: Respond to Lead and Advance Funnel
 */
export const automateLeadResponse = async (lead: Lead): Promise<boolean> => {
  try {
    const tenantId = lead.tenant_id || getCurrentTenantId();
    if (!tenantId || !lead.phone) {
      console.warn('Cannot automate: missing tenantId or phone');
      return false;
    }

    // 1. Get active Evolution instance for this tenant
    const { data: instances, error: instError } = await supabase
      .from('whatsapp_instances')
      .select('*')
      .eq('tenant_id', tenantId)
      .eq('status', 'connected')
      .limit(1);

    if (instError || !instances || instances.length === 0) {
      console.warn('No active WhatsApp instance found for automation');
      return false;
    }

    const instance = instances[0] as EvolutionInstance;

    // 2. Format localized message
    const message = `Olá ${lead.name}! 👋\n\nRecebemos seu interesse e já estamos analisando. Em breve um de nossos consultores entrará em contato.\n\nEnquanto isso, você tem alguma dúvida específica?`;

    // 3. Send Message
    const sent = await sendWhatsAppMessage(instance, lead.phone, message);

    if (sent) {
      // 4. Update Lead status to QUALIFICATION
      await updateLead(lead.id, { 
        status: LeadStatus.QUALIFICATION,
        last_contact_at: new Date().toISOString()
      });

      // 5. Log activity
      await addLeadActivity({
        lead_id: lead.id,
        type: 'WHATSAPP',
        subject: 'Automação Evolution API',
        description: 'Mensagem inicial enviada automaticamente e lead movido para Qualificação.'
      });

      console.log(`✅ Automation triggered for lead ${lead.name}`);
      return true;
    }

    return false;
  } catch (error) {
    console.error('Error in automateLeadResponse:', error);
    return false;
  }
};
/**
 * Fetches all WhatsApp instances (for Super Admin)
 */
export const getAllWhatsAppInstances = async (): Promise<EvolutionInstance[]> => {
  try {
    const { data, error } = await supabase
      .from('whatsapp_instances')
      .select('*, tenants(name)')
      .is('deleted_at', null);

    if (error) {
      console.error('Error fetching all instances:', error);
      return [];
    }

    return data as any[];
  } catch (error) {
    console.error('Error in getAllWhatsAppInstances:', error);
    return [];
  }
};

/**
 * Syncs instance details with Evolution API
 */
export const syncInstanceDetails = async (instance: EvolutionInstance): Promise<EvolutionInstance | null> => {
  try {
    // 1. Fetch connection state from Evolution API
    const response = await fetch(`${instance.webhook_url}/instance/connectionState/${instance.instance_id}`, {
      method: 'GET',
      headers: {
        'apikey': instance.api_key
      }
    });

    if (!response.ok) {
      console.error('Failed to fetch connection state from Evolution API');
      return null;
    }

    const stateData = await response.json();
    const isConnected = stateData.instance?.state === 'open';
    const status = isConnected ? 'connected' : 'disconnected';

    // 2. Fetch Profile Info if connected
    let phone = instance.phone_number;
    let profilePic = instance.profile_picture_url;

    if (isConnected) {
      const profileResponse = await fetch(`${instance.webhook_url}/instance/fetchInstances/${instance.instance_id}`, {
        method: 'GET',
        headers: {
          'apikey': instance.api_key
        }
      });

      if (profileResponse.ok) {
        const profileData = await profileResponse.json();
        // The structure might vary, typical Evolution v2:
        phone = profileData.instance?.owner || phone;
        profilePic = profileData.instance?.profilePictureUrl || profilePic;
      }
    }

    // 3. Update Supabase
    const { data, error } = await supabase
      .from('whatsapp_instances')
      .update({
        status,
        phone_number: phone,
        profile_picture_url: profilePic,
        updated_at: new Date().toISOString()
      })
      .eq('id', instance.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating instance in Supabase:', error);
      return null;
    }

    return data as EvolutionInstance;
  } catch (error) {
    console.error('Error in syncInstanceDetails:', error);
    return null;
  }
};

/**
 * Tests the connection to the Evolution API
 */
export const testEvolutionConnection = async (baseUrl: string, apiKey: string): Promise<{ success: boolean; message: string }> => {
  try {
    // Basic validation
    if (!baseUrl || !apiKey) {
      return { success: false, message: 'URL e API Key são obrigatórios.' };
    }

    // Usually Evolution API has a /health endpoint or we can try fetching instances which is a safe read operation
    // Using fetchInstances as it's a standard method to check auth + reachability
    const response = await fetch(`${baseUrl}/instance/fetchInstances`, {
      method: 'GET',
      headers: {
        'apikey': apiKey,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      return { success: true, message: 'Conexão estabelecida com sucesso!' };
    }

    if (response.status === 401 || response.status === 403) {
      return { success: false, message: 'Falha de autenticação. Verifique a API Key.' };
    }

    return { success: false, message: `Erro ao conectar: ${response.statusText}` };

  } catch (error) {
    console.error('Test connection error:', error);
    return { success: false, message: 'Erro de rede ou URL inválida.' };
  }
};



/**
 * Fetches all instances directly from the Evolution API
 */
export const fetchInstancesFromApi = async (baseUrl: string, globalApiKey: string): Promise<EvolutionInstance[]> => {
  try {
    const response = await fetch(`${baseUrl}/instance/fetchInstances`, {
      method: 'GET',
      headers: {
        'apikey': globalApiKey
      }
    });

    if (!response.ok) {
        console.error('Failed to fetch instances from API');
        return [];
    }

    const data = await response.json();
    console.log('🔍 Raw Evolution API List Response:', data);

    const instancesData = Array.isArray(data) ? data : (data.instances || []);
    
    // Process instances and fetch details in parallel to ensure we get the Picture
    const detailedInstances = await Promise.all(instancesData.map(async (inst: any) => {
        let instanceObj = inst.instance || inst;
        const instanceName = instanceObj.instanceName || instanceObj.name;
        
        // Try to fetch specific details if name is available (this endpoint usually has the picture)
        if (instanceName) {
            try {
                const detailResponse = await fetch(`${baseUrl}/instance/fetchInstances/${instanceName}`, {
                   method: 'GET',
                   headers: { 'apikey': globalApiKey }
                });
                if (detailResponse.ok) {
                    const detailData = await detailResponse.json();
                    if (detailData.instance) {
                        instanceObj = { ...instanceObj, ...detailData.instance };
                    }
                }
            } catch (err) {
                console.warn(`Failed to fetch details for ${instanceName}`, err);
            }
        }

       // Status Parsing
       const rawStatus = instanceObj.status || instanceObj.state || instanceObj.connectionStatus || 'unknown';
       const isConnected = rawStatus === 'open' || rawStatus === 'connected' || rawStatus === 'online';
       
       // Phone Parsing
       const rawOwner = instanceObj.owner || instanceObj.id || ''; 
       const phone = rawOwner.split('@')[0];

       // Picture Parsing (try multiple locations)
       const picUrl = instanceObj.profilePictureUrl || instanceObj.profile_picture_url || instanceObj.profilePicUrl || '';

       return {
          id: instanceObj.id || instanceObj.instanceId || `temp-${Date.now()}-${Math.random()}`, 
          tenant_id: 'global-view', 
          instance_name: instanceName || 'Sem Nome',
          instance_id: instanceName || instanceObj.instanceId || 'unknown',
          webhook_url: baseUrl, 
          api_key: instanceObj.apikey || instanceObj.token || '****************', 
          status: isConnected ? 'connected' : 'disconnected',
          phone_number: phone || 'Sem número',
          profile_picture_url: picUrl
       };
    }));

    return detailedInstances;

  } catch (error) {
    console.error('Error fetching instances from API:', error);
    return [];
  }
};

/**
 * Configure Webhook for a specific instance
 */
export const setInstanceWebhook = async (
    baseUrl: string, 
    globalApiKey: string, 
    instanceName: string, 
    webhookUrl: string
): Promise<boolean> => {
    try {
        const response = await fetch(`${baseUrl}/webhook/set/${instanceName}`, {
            method: 'POST',
            headers: {
                'apikey': globalApiKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                webhook: {
                    enabled: true,
                    url: webhookUrl,
                    events: ['MESSAGES_UPSERT']
                }
            })
        });

        if (response.ok) {
            console.log(`✅ Webhook configured for ${instanceName}`);
            return true;
        } else {
            const err = await response.json();
            console.error(`❌ Failed to configure webhook for ${instanceName}:`, err);
            return false;
        }
    } catch (error) {
        console.error(`Error setting webhook for ${instanceName}:`, error);
        return false;
    }
};
