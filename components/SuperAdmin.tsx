
import React, { useState, useEffect } from 'react';
import { PlanManager } from './SuperAdmin/PlanManager';
import { DomainManager } from './SuperAdmin/DomainManager';
import { IntegrationsManager } from './SuperAdmin/IntegrationsManager';
import { APIKeysConfig } from './SuperAdmin/APIKeysConfig';
import { TenantRegistrationModal } from './SuperAdmin/TenantRegistrationModal';

export const SuperAdmin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'plans' | 'domains' | 'integrations' | 'api-keys'>('overview');

  const [tenants, setTenants] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load tenants from Supabase
  useEffect(() => {
    loadTenants();
  }, []);

  const loadTenants = async () => {
    setIsLoading(true);
    try {
      const { getTenants } = await import('../services/tenantService');
      const data = await getTenants();
      setTenants(data);
    } catch (error) {
      console.error('Error loading tenants:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTenantCreated = () => {
    loadTenants(); // Reload tenants after successful creation
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ... Header ... */}
      <div className="bg-slate-900 p-8 rounded-3xl text-white flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-20 -mr-16 -mt-16 pointer-events-none" />
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-2 flex items-center gap-3">🛡️ Painel Master SaaS</h2>
          <p className="text-slate-400">Controle global de tenants, planos e faturamento da Imobzy.</p>
        </div>
        <div className="text-right relative z-10">
           <p className="text-4xl font-black text-primary">R$ 142.500</p>
           <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Receita Mensal Atual (MRR)</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
         {[
             { id: 'overview', label: 'Visão Geral' },
             { id: 'plans', label: 'Planos e Preços' },
             { id: 'domains', label: 'Domínios e DNS' },
             { id: 'integrations', label: 'Integrações' },
             { id: 'api-keys', label: '🔑 API Keys' },
         ].map(tab => (
             <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                    activeTab === tab.id 
                    ? 'bg-white text-slate-800 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                }`}
             >
                 {tab.label}
             </button>
         ))}
      </div>

      {/* Content Area */}
      <div>
         {activeTab === 'overview' && (
             <div className="space-y-4">
                 <div className="flex justify-end">
                    <button 
                      onClick={() => setIsModalOpen(true)} 
                      className="bg-primary text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
                    >
                      + Nova Imobiliária
                    </button>
                 </div>

                 <div className="bg-white rounded-3xl shadow-sm border overflow-hidden animate-fadeIn">
                    <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b">
                        <tr>
                        <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Tenant / Imobiliária</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Plano</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase text-center">Usuários</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Status</th>
                        <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase text-right">Gestão</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {tenants.map(t => (
                        <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-8 py-5">
                            <p className="font-bold text-slate-800 text-sm">{t.name}</p>
                            <p className="text-[10px] text-slate-400 tracking-wider">ID: {t.id.substring(0, 8)}</p>
                            </td>
                            <td className="px-8 py-5">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                                t.plan === 'ENTERPRISE' ? 'bg-purple-100 text-purple-700' : 
                                t.plan === 'PRO' ? 'bg-blue-100 text-blue-700' :
                                'bg-green-100 text-green-700'
                            }`}>
                                {t.plan}
                            </span>
                            </td>
                            <td className="px-8 py-5 text-center text-sm font-medium text-slate-600">{t.max_users || 0}</td>
                            <td className="px-8 py-5">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                t.subscription_status === 'active' ? 'text-emerald-600' : 'text-amber-600'
                            }`}>
                                ● {t.subscription_status || 'active'}
                            </span>
                            </td>
                            <td className="px-8 py-5 text-right">
                            <button className="text-primary font-bold text-xs hover:underline">Configurar Tenant</button>
                            </td>
                        </tr>
                        ))}
                        {tenants.length === 0 && !isLoading && (
                          <tr>
                            <td colSpan={5} className="px-8 py-12 text-center text-slate-400">
                              Nenhuma imobiliária cadastrada. Clique em "+ Nova Imobiliária" para começar.
                            </td>
                          </tr>
                        )}
                        {isLoading && (
                          <tr>
                            <td colSpan={5} className="px-8 py-12 text-center text-slate-400">
                              Carregando...
                            </td>
                          </tr>
                        )}
                    </tbody>
                    </table>
                </div>
            </div>
         )}
         
         {activeTab === 'plans' && <PlanManager />}
         {activeTab === 'domains' && <DomainManager />}
         {activeTab === 'integrations' && <IntegrationsManager />}
         {activeTab === 'api-keys' && <APIKeysConfig />}
      </div>

      {/* Tenant Registration Modal */}
      <TenantRegistrationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleTenantCreated}
      />
    </div>
  );
};
