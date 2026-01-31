import React, { useState } from 'react';

interface Domain {
  id: string;
  tenant: string;
  url: string;
  status: 'active' | 'pending' | 'error';
  lastCheck: string;
}

export const DomainManager: React.FC = () => {
  const [domains, setDomains] = useState<Domain[]>([
    { id: '1', tenant: 'Imobiliária Terra', url: 'terraboa.com.br', status: 'active', lastCheck: '10 min atrás' },
    { id: '2', tenant: 'Urban House', url: 'urbanhouse.imobzy.com', status: 'active', lastCheck: '2 min atrás' },
    { id: '3', tenant: 'Fazendas MT', url: 'fazendasmt.com.br', status: 'pending', lastCheck: 'Agora' },
  ]);

  const [checking, setChecking] = useState<string | null>(null);

  const verifyDNS = (id: string) => {
    setChecking(id);
    // Simulate Vercel API call
    setTimeout(() => {
        setDomains(prev => prev.map(d => d.id === id ? { ...d, status: 'active', lastCheck: 'Agora' } : d));
        setChecking(null);
    }, 2000);
  };

  const [newDomain, setNewDomain] = useState({ tenant: '', url: '' });

  const handleAddDomain = () => {
    if (!newDomain.tenant || !newDomain.url) return;
    setDomains(prev => [...prev, {
      id: Date.now().toString(),
      tenant: newDomain.tenant,
      url: newDomain.url,
      status: 'pending',
      lastCheck: 'Aguardando verificação'
    }]);
    setNewDomain({ tenant: '', url: '' });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-slate-900 p-6 rounded-2xl text-white flex justify-between items-center">
        <div>
             <h3 className="text-lg font-bold">Vercel Domain API</h3>
             <p className="text-slate-400 text-sm">Status da integração: <span className="text-emerald-400 font-bold">Conectado (Mock)</span></p>
        </div>
        <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
            Configurar API Key
        </button>
      </div>

      {/* Add New Domain Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-end">
         <div className="flex-1 space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Nome do Tenant / Imobiliária</label>
            <input 
                type="text" 
                placeholder="Ex: Imobiliária Silva"
                value={newDomain.tenant}
                onChange={e => setNewDomain({...newDomain, tenant: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
         </div>
         <div className="flex-1 space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Domínio Personalizado</label>
            <input 
                type="text" 
                placeholder="Ex: imobiliariasilva.com.br"
                value={newDomain.url}
                onChange={e => setNewDomain({...newDomain, url: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
         </div>
         <button 
            onClick={handleAddDomain}
            disabled={!newDomain.tenant || !newDomain.url}
            className="bg-primary text-white font-bold px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors h-[38px]"
         >
            + Adicionar
         </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-slate-50 border-b">
                <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Tenant</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Domínio</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Status Vercel</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">Ação</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {domains.map(domain => (
                    <tr key={domain.id} className="hover:bg-slate-50/50">
                        <td className="px-6 py-4 font-medium text-slate-700">{domain.tenant}</td>
                        <td className="px-6 py-4 font-mono text-sm text-slate-600">{domain.url}</td>
                        <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-2 text-xs font-bold px-2 py-1 rounded-full ${
                                domain.status === 'active' ? 'bg-green-50 text-green-600' :
                                domain.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                            }`}>
                                <span className={`w-2 h-2 rounded-full ${
                                     domain.status === 'active' ? 'bg-green-500' :
                                     domain.status === 'pending' ? 'bg-amber-500' : 'bg-red-500'
                                }`} />
                                {domain.status === 'active' ? 'Válido' : 
                                 domain.status === 'pending' ? 'Verificando DNS...' : 'Erro DNS'}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                             <button 
                                onClick={() => verifyDNS(domain.id)}
                                disabled={domain.status === 'active' || checking === domain.id}
                                className="text-xs font-bold text-primary hover:bg-blue-50 px-3 py-1.5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                             >
                                {checking === domain.id ? 'Verificando...' : '🔄 Revalidar'}
                             </button>
                        </td>
                    </tr>
                ))}
            </tbody>
         </table>
      </div>
    </div>
  );
};
