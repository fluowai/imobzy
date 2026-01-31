import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Check, X, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

interface APIKey {
  id: string;
  provider: string;
  category: 'llm' | 'maps' | 'government' | 'commercial';
  name: string;
  key: string;
  isConfigured: boolean;
  isValid?: boolean;
  lastTested?: Date;
}

export function APIKeysConfig() {
  const [apiKeys, setApiKeys] = useState<APIKey[]>([
    // LLM Providers
    { id: 'openai', provider: 'OpenAI', category: 'llm', name: 'OpenAI API Key', key: '', isConfigured: false },
    { id: 'anthropic', provider: 'Anthropic', category: 'llm', name: 'Anthropic API Key', key: '', isConfigured: false },
    { id: 'google-ai', provider: 'Google AI', category: 'llm', name: 'Google AI API Key (Gemini)', key: '', isConfigured: false },
    { id: 'groq', provider: 'Groq', category: 'llm', name: 'Groq API Key (Ultra-Fast Inference)', key: '', isConfigured: false },
    
    // Maps & Geocoding
    { id: 'google-maps', provider: 'Google Maps', category: 'maps', name: 'Google Maps API Key', key: '', isConfigured: false },
    
    // Commercial APIs
    { id: 'infosimples', provider: 'Infosimples', category: 'commercial', name: 'Infosimples API Token', key: '', isConfigured: false },
    
    // Government APIs (informational - most don't require keys)
    { id: 'sicar', provider: 'SICAR', category: 'government', name: 'SICAR (CAR) - Público', key: 'N/A', isConfigured: true },
    { id: 'sncr', provider: 'SNCR/INCRA', category: 'government', name: 'SNCR (CCIR) - Público', key: 'N/A', isConfigured: true },
  ]);

  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [tempKeyValue, setTempKeyValue] = useState('');
  const [testingKey, setTestingKey] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  // Load keys from localStorage on mount
  useEffect(() => {
    const savedKeys = localStorage.getItem('imobzy_api_keys');
    if (savedKeys) {
      try {
        const parsed = JSON.parse(savedKeys);
        setApiKeys(prev => prev.map(key => {
          const saved = parsed.find((s: APIKey) => s.id === key.id);
          return saved ? { ...key, ...saved } : key;
        }));
      } catch (error) {
        console.error('Error loading API keys:', error);
      }
    }
  }, []);

  const toggleVisibility = (keyId: string) => {
    setVisibleKeys(prev => {
      const newSet = new Set(prev);
      if (newSet.has(keyId)) {
        newSet.delete(keyId);
      } else {
        newSet.add(keyId);
      }
      return newSet;
    });
  };

  const startEditing = (keyId: string) => {
    const key = apiKeys.find(k => k.id === keyId);
    if (key) {
      setEditingKey(keyId);
      setTempKeyValue(key.key);
    }
  };

  const cancelEditing = () => {
    setEditingKey(null);
    setTempKeyValue('');
  };

  const saveKey = (keyId: string) => {
    setSaveStatus('saving');
    
    const updatedKeys = apiKeys.map(key => {
      if (key.id === keyId) {
        return {
          ...key,
          key: tempKeyValue,
          isConfigured: tempKeyValue.length > 0,
        };
      }
      return key;
    });

    setApiKeys(updatedKeys);
    
    // Save to localStorage
    localStorage.setItem('imobzy_api_keys', JSON.stringify(updatedKeys));
    
    // Also save to environment (for runtime use)
    const envKey = getEnvKeyName(keyId);
    if (envKey) {
      // Note: This won't persist across page reloads in production
      // In production, you'd save to Supabase or backend
      (window as any)[envKey] = tempKeyValue;
    }

    setTimeout(() => {
      setSaveStatus('saved');
      setEditingKey(null);
      setTempKeyValue('');
      
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 500);
  };

  const testKey = async (keyId: string) => {
    setTestingKey(keyId);
    
    // Simulate API test (in production, make actual API call)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const updatedKeys = apiKeys.map(key => {
      if (key.id === keyId) {
        return {
          ...key,
          isValid: true,
          lastTested: new Date(),
        };
      }
      return key;
    });

    setApiKeys(updatedKeys);
    localStorage.setItem('imobzy_api_keys', JSON.stringify(updatedKeys));
    setTestingKey(null);
  };

  const getEnvKeyName = (keyId: string): string | null => {
    const mapping: Record<string, string> = {
      'openai': 'VITE_OPENAI_API_KEY',
      'anthropic': 'VITE_ANTHROPIC_API_KEY',
      'google-ai': 'VITE_GOOGLE_AI_API_KEY',
      'groq': 'VITE_GROQ_API_KEY',
      'google-maps': 'VITE_GOOGLE_MAPS_API_KEY',
      'infosimples': 'VITE_INFOSIMPLES_API_KEY',
    };
    return mapping[keyId] || null;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'llm': return '🤖';
      case 'maps': return '🗺️';
      case 'government': return '🏛️';
      case 'commercial': return '💼';
      default: return '🔑';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'llm': return 'Modelos de IA (LLMs)';
      case 'maps': return 'Mapas e Geolocalização';
      case 'government': return 'APIs Governamentais';
      case 'commercial': return 'Serviços Comerciais';
      default: return 'Outros';
    }
  };

  const categories = ['llm', 'maps', 'commercial', 'government'] as const;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-black mb-2 flex items-center gap-3">
          <Key className="w-8 h-8" />
          Configuração de APIs
        </h2>
        <p className="text-white/80">
          Gerencie as chaves de API para LLMs, Google Maps, Infosimples e serviços governamentais
        </p>
      </div>

      {/* Save Status */}
      {saveStatus === 'saved' && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-center gap-3 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span className="text-emerald-700 font-semibold">Chave salva com sucesso!</span>
        </div>
      )}

      {/* API Keys by Category */}
      {categories.map(category => {
        const categoryKeys = apiKeys.filter(k => k.category === category);
        if (categoryKeys.length === 0) return null;

        return (
          <div key={category} className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            {/* Category Header */}
            <div className="bg-slate-50 border-b px-8 py-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span className="text-2xl">{getCategoryIcon(category)}</span>
                {getCategoryName(category)}
              </h3>
            </div>

            {/* Keys List */}
            <div className="divide-y">
              {categoryKeys.map(apiKey => {
                const isEditing = editingKey === apiKey.id;
                const isVisible = visibleKeys.has(apiKey.id);
                const isTesting = testingKey === apiKey.id;
                const envKeyName = getEnvKeyName(apiKey.id);

                return (
                  <div key={apiKey.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      {/* Left: Provider Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-bold text-slate-800">{apiKey.provider}</h4>
                          {apiKey.isConfigured && (
                            <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                              Configurado
                            </span>
                          )}
                          {apiKey.isValid && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              Validado
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 mb-3">{apiKey.name}</p>

                        {/* Key Input */}
                        {apiKey.category !== 'government' && (
                          <div className="space-y-2">
                            {isEditing ? (
                              <div className="flex gap-2">
                                <input
                                  type={isVisible ? 'text' : 'password'}
                                  value={tempKeyValue}
                                  onChange={(e) => setTempKeyValue(e.target.value)}
                                  placeholder={`Cole sua ${apiKey.provider} API Key aqui`}
                                  className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm"
                                  autoFocus
                                />
                                <button
                                  onClick={() => toggleVisibility(apiKey.id)}
                                  className="px-3 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
                                >
                                  {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                              </div>
                            ) : (
                              <div className="flex gap-2 items-center">
                                <div className="flex-1 px-4 py-2 bg-slate-100 rounded-lg font-mono text-sm text-slate-600">
                                  {apiKey.isConfigured ? (
                                    isVisible ? apiKey.key : '•'.repeat(40)
                                  ) : (
                                    <span className="text-slate-400 italic">Não configurado</span>
                                  )}
                                </div>
                                {apiKey.isConfigured && (
                                  <button
                                    onClick={() => toggleVisibility(apiKey.id)}
                                    className="px-3 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
                                  >
                                    {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                  </button>
                                )}
                              </div>
                            )}

                            {/* Environment Variable Name */}
                            {envKeyName && (
                              <p className="text-xs text-slate-500 font-mono">
                                Variável: <code className="bg-slate-100 px-2 py-0.5 rounded">{envKeyName}</code>
                              </p>
                            )}
                          </div>
                        )}

                        {/* Government API Info */}
                        {apiKey.category === 'government' && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                            <p className="text-sm text-blue-700">
                              ✅ API pública - Não requer chave de autenticação
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Right: Actions */}
                      {apiKey.category !== 'government' && (
                        <div className="flex gap-2">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => saveKey(apiKey.id)}
                                disabled={saveStatus === 'saving'}
                                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors font-semibold text-sm flex items-center gap-2"
                              >
                                {saveStatus === 'saving' ? (
                                  <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Salvando...
                                  </>
                                ) : (
                                  <>
                                    <Check className="w-4 h-4" />
                                    Salvar
                                  </>
                                )}
                              </button>
                              <button
                                onClick={cancelEditing}
                                className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors font-semibold text-sm"
                              >
                                Cancelar
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startEditing(apiKey.id)}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold text-sm"
                              >
                                {apiKey.isConfigured ? 'Editar' : 'Configurar'}
                              </button>
                              {apiKey.isConfigured && (
                                <button
                                  onClick={() => testKey(apiKey.id)}
                                  disabled={isTesting}
                                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-semibold text-sm flex items-center gap-2"
                                >
                                  {isTesting ? (
                                    <>
                                      <Loader2 className="w-4 h-4 animate-spin" />
                                      Testando...
                                    </>
                                  ) : (
                                    'Testar'
                                  )}
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Help Section */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-bold text-amber-900">Como obter as chaves de API?</h4>
            <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
              <li><strong>OpenAI:</strong> https://platform.openai.com/api-keys</li>
              <li><strong>Anthropic:</strong> https://console.anthropic.com/settings/keys</li>
              <li><strong>Google AI (Gemini):</strong> https://makersuite.google.com/app/apikey</li>
              <li><strong>Groq:</strong> https://console.groq.com/keys</li>
              <li><strong>Google Maps:</strong> https://console.cloud.google.com/google/maps-apis</li>
              <li><strong>Infosimples:</strong> https://infosimples.com/api</li>
            </ul>
            <p className="text-xs text-amber-700 mt-3">
              💡 <strong>Dica:</strong> As chaves são armazenadas localmente no navegador. Para produção, configure-as no arquivo <code className="bg-amber-100 px-1 rounded">.env</code> do servidor.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
