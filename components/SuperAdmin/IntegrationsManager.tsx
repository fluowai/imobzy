import React, { useState, useEffect } from 'react';
import { getAllWhatsAppInstances, syncInstanceDetails, EvolutionInstance, testEvolutionConnection, fetchInstancesFromApi, setInstanceWebhook } from '../../services/evolutionService';

export const IntegrationsManager: React.FC = () => {
  const [instances, setInstances] = useState<EvolutionInstance[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [isSyncingApi, setIsSyncingApi] = useState(false);
  
  // Configuration State
  const [config, setConfig] = useState({
    evolutionUrl: 'https://api.evolution-chat.com',
    apiKey: '',
    customWebhookBase: 'https://webhook.consultio.com.br/',
    status: 'unknown'
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // Load config from localStorage on mount
  useEffect(() => {
    const savedUrl = localStorage.getItem('evolution_api_url');
    const savedKey = localStorage.getItem('evolution_api_key');
    const savedWebhook = localStorage.getItem('evolution_webhook_base');
    
    if (savedUrl || savedKey || savedWebhook) {
      setConfig(prev => ({
        ...prev,
        evolutionUrl: savedUrl || prev.evolutionUrl,
        apiKey: savedKey || prev.apiKey,
        customWebhookBase: savedWebhook || prev.customWebhookBase
      }));
    }
  }, []);

  const fetchInstances = async () => {
    try {
      setLoading(true);
      const data = await getAllWhatsAppInstances();
      setInstances(data);
    } catch (error) {
      console.error('Error fetching instances:', error);
    } finally {
      setLoading(false);
    }
  };

  // Initially try to fetch from LocalStorage, then DB if empty
  useEffect(() => {
    const cachedInstances = localStorage.getItem('evolution_instances_cache');
    if (cachedInstances) {
      try {
        setInstances(JSON.parse(cachedInstances));
        setLoading(false);
      } catch (e) {
        fetchInstances();
      }
    } else {
      fetchInstances();
    }
  }, []);

  const handleSyncFromApi = async () => {
    setIsSyncingApi(true);
    setFeedbackMessage(null);
    let configuredCount = 0;

    try {
      if (!config.evolutionUrl || !config.apiKey) {
        setFeedbackMessage({ type: 'error', text: 'Configure a URL e API Key antes de sincronizar.' });
        return;
      }

      // 1. Fetch Instances
      const apiInstances = await fetchInstancesFromApi(config.evolutionUrl, config.apiKey);
      
      if (apiInstances.length > 0) {
        setInstances(apiInstances);
        localStorage.setItem('evolution_instances_cache', JSON.stringify(apiInstances));
        
        // 2. Auto-configure Webhooks
        if (config.customWebhookBase) {
            for (const instance of apiInstances) {
                // Ensure trailing slash
                const base = config.customWebhookBase.endsWith('/') ? config.customWebhookBase : `${config.customWebhookBase}/`;
                const targetWebhook = `${base}${instance.instance_name}`;
                
                // Only update if needed (Logic simplified: always update to ensure correctness for now)
                await setInstanceWebhook(config.evolutionUrl, config.apiKey, instance.instance_name, targetWebhook);
                configuredCount++;
            }
        }

        setFeedbackMessage({ type: 'success', text: `${apiInstances.length} instâncias encontradas. ${configuredCount} webhooks configurados.` });
      } else {
         setFeedbackMessage({ type: 'error', text: 'Nenhuma instância encontrada na API.' });
      }

    } catch (error) {
       console.error(error);
       setFeedbackMessage({ type: 'error', text: 'Erro ao buscar instâncias da API.' });
    } finally {
      setIsSyncingApi(false);
    }
  };

  const handleSync = async (instance: EvolutionInstance) => {
    try {
      setSyncingId(instance.id);
      const updated = await syncInstanceDetails(instance);
      if (updated) {
        setInstances(prev => prev.map(inst => inst.id === updated.id ? updated : inst));
      }
    } catch (error) {
      console.error('Error syncing instance:', error);
    } finally {
      setSyncingId(null);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsSaving(true);
    try {
      localStorage.setItem('evolution_api_url', config.evolutionUrl);
      localStorage.setItem('evolution_api_key', config.apiKey);
      localStorage.setItem('evolution_webhook_base', config.customWebhookBase);
      setFeedbackMessage({ type: 'success', text: 'Configurações salvas com sucesso!' });
      
      // Clear message after 3 seconds
      setTimeout(() => setFeedbackMessage(null), 3000);
    } catch (error) {
      setFeedbackMessage({ type: 'error', text: 'Erro ao salvar configurações.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTest = async () => {
    setIsTesting(true);
    setFeedbackMessage(null);
    try {
      const result = await testEvolutionConnection(config.evolutionUrl, config.apiKey);
      
      setConfig(prev => ({
        ...prev,
        status: result.success ? 'online' : 'offline'
      }));

      setFeedbackMessage({ 
        type: result.success ? 'success' : 'error', 
        text: result.message 
      });

    } catch (error) {
       setConfig(prev => ({ ...prev, status: 'offline' }));
       setFeedbackMessage({ type: 'error', text: 'Erro inesperado ao testar conexão.' });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Evolution API Config */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6 h-fit">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                    📞
                  </div>
                  <div>
                      <h3 className="font-bold text-slate-800">Evolution API (WhatsApp)</h3>
                      <p className="text-xs text-slate-500">Gateway Global de Mensagens</p>
                  </div>
                  <div className="ml-auto">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          config.status === 'online' ? 'bg-green-100 text-green-700' : 
                          config.status === 'offline' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                          ● {config.status === 'online' ? 'Online' : config.status === 'offline' ? 'Offline' : 'Desconhecido'}
                      </span>
                  </div>
              </div>

              <div className="space-y-4">
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Base URL</label>
                      <input 
                        type="text" 
                        name="evolutionUrl"
                        value={config.evolutionUrl}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                        placeholder="https://api.seudomino.com"
                      />
                  </div>
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Global API Key</label>
                      <input 
                        type="password" 
                        name="apiKey"
                        value={config.apiKey}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                        placeholder="Insira sua Global API Key"
                      />
                  </div>
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Base Webhook (Auto-configuração)</label>
                      <div className="flex gap-2">
                        <input 
                            type="text" 
                            name="customWebhookBase"
                            value={config.customWebhookBase}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-500" 
                            placeholder="https://webhook.seudomino.com/"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">Configurado automaticamente como: {config.customWebhookBase}{'{instancia}'}</p>
                  </div>
              </div>

              {feedbackMessage && (
                  <div className={`p-3 rounded-lg text-xs font-bold ${
                      feedbackMessage.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                      {feedbackMessage.text}
                  </div>
              )}

              <div className="pt-4 flex gap-3">
                  <button 
                    onClick={handleTest}
                    disabled={isTesting}
                    className="flex-1 bg-slate-100 text-slate-600 font-bold py-2 rounded-lg text-sm hover:bg-slate-200 disabled:opacity-50"
                  >
                      {isTesting ? 'Testando...' : 'Testar Conexão'}
                  </button>
                  <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex-1 bg-primary text-white font-bold py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-500/30"
                  >
                      {isSaving ? 'Salvando...' : 'Salvar Configuração'}
                  </button>
              </div>
          </div>

          {/* Connected Instances */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-[700px]">
              <div className="flex justify-between items-center mb-4 shrink-0">
                  <div>
                    <h3 className="font-bold text-slate-800">Instâncias Detectadas</h3>
                    <p className="text-xs text-slate-500">{instances.length} instâncias encontradas</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                        onClick={handleSyncFromApi}
                        disabled={isSyncingApi}
                        className="bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-purple-200 disabled:opacity-50 flex items-center gap-1 shadow-sm transition-all"
                    >
                        {isSyncingApi ? (
                            <>
                                <span className="animate-spin text-sm">🔄</span>
                                <span>Processando...</span>
                            </>
                        ) : (
                            <>
                                <span>🚀</span>
                                <span>Sincronizar & Configurar</span>
                            </>
                        )}
                    </button>
                    <button 
                        onClick={fetchInstances}
                        className="text-xs font-bold text-primary hover:underline px-2"
                        disabled={loading}
                    >
                        Atualizar Local
                    </button>
                  </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                  {loading ? (
                    <div className="py-8 text-center text-slate-400 text-sm">Carregando instâncias...</div>
                  ) : instances.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-400 gap-2">
                       <span className="text-4xl">📱</span>
                       <span className="text-sm font-medium">Nenhuma instância encontrada.</span>
                       <span className="text-xs">Configure a API ao lado e clique em Sincronizar.</span>
                    </div>
                  ) : (
                    instances.map((inst) => (
                      <div key={inst.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-primary/30 transition-all group relative overflow-hidden">
                          {/* Header with Status */}
                          <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                  <div className="relative">
                                    {inst.profile_picture_url ? (
                                    <img 
                                        src={inst.profile_picture_url} 
                                        alt={inst.instance_name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                                    />
                                    ) : (
                                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 font-bold text-lg">
                                        {inst.instance_name ? inst.instance_name.charAt(0).toUpperCase() : '?'}
                                    </div>
                                    )}
                                     <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                    inst.status === 'connected' ? 'bg-green-500' : 
                                    inst.status === 'qr_code' ? 'bg-amber-500' : 'bg-red-500'
                                    }`} />
                                  </div>
                                  <div>
                                      <h4 className="font-bold text-slate-800">{inst.instance_name}</h4>
                                      <p className="text-xs text-slate-500 font-mono">{inst.phone_number || 'Sem número'}</p>
                                  </div>
                              </div>
                              <div className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider ${
                                  inst.status === 'connected' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}>
                                  {inst.status}
                              </div>
                          </div>

                          {/* Details Grid */}
                          <div className="grid grid-cols-2 gap-3 text-xs bg-white p-3 rounded-lg border border-slate-100">
                             <div>
                                <p className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">Instance ID</p>
                                <p className="font-mono text-slate-600 truncate bg-slate-50 px-1 py-0.5 rounded">{inst.instance_id}</p>
                             </div>
                             <div>
                                <p className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">Webhook URL</p>
                                <p className="font-mono text-slate-600 truncate w-full" title={inst.webhook_url}>{inst.webhook_url || '-'}</p>
                             </div>
                             <div className="col-span-2">
                                <p className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">API Key</p>
                                <div className="flex items-center gap-2">
                                    <p className="font-mono text-slate-600 truncate bg-slate-50 px-2 py-1 rounded w-full border border-slate-100">
                                        {inst.api_key}
                                    </p>
                                    <button 
                                        onClick={() => {navigator.clipboard.writeText(inst.api_key)}}
                                        className="text-primary hover:bg-blue-50 p-1.5 rounded transition-colors"
                                        title="Copiar API Key"
                                    >
                                        📋
                                    </button>
                                </div>
                             </div>
                          </div>

                          <div className="mt-3 flex gap-2">
                             <button className="flex-1 bg-white border border-slate-200 text-slate-600 text-xs font-bold py-2 rounded-lg hover:bg-slate-50">
                                Ver Detalhes
                             </button>
                             <button 
                                disabled={syncingId === inst.id}
                                onClick={() => handleSync(inst)}
                                className="w-10 flex items-center justify-center bg-primary text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                title="Atualizar Status"
                             >
                                {syncingId === inst.id ? '🔄' : '⚡'}
                             </button>
                          </div>
                      </div>
                    ))
                  )}
              </div>
              
              <button className="w-full mt-4 border-2 border-dashed border-slate-200 text-slate-400 font-bold py-3 rounded-xl hover:bg-slate-50 hover:text-slate-600 transition-colors shrink-0">
                  + Nova Instância (Master)
              </button>
          </div>
       </div>
    </div>
  );
};
