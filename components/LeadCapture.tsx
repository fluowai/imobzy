
import React, { useState } from 'react';

export const LeadCapture: React.FC = () => {
  const [showEditor, setShowEditor] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Captação Avançada</h2>
          <p className="text-secondary text-sm">Crie formulários inteligentes e popups de conversão.</p>
        </div>
        <button 
          onClick={() => setShowEditor(true)}
          className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200"
        >
          + Novo Formulário / Popup
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            📋 Formulários Ativos
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Captura Home Rural', leads: 145, conv: '12%', status: 'Active' },
              { name: 'Lead Imóvel Urbano', leads: 89, conv: '8.4%', status: 'Active' },
              { name: 'Newsletter Novidades', leads: 230, conv: '3.1%', status: 'Paused' },
            ].map((form, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border flex items-center justify-between group hover:border-primary transition-all">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-xl">📄</div>
                  <div>
                    <h4 className="font-bold text-slate-800">{form.name}</h4>
                    <p className="text-xs text-slate-400">Criado há 12 dias</p>
                  </div>
                </div>
                <div className="flex gap-12 text-center">
                  <div>
                    <p className="text-lg font-black text-slate-800">{form.leads}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Leads</p>
                  </div>
                  <div>
                    <p className="text-lg font-black text-emerald-500">{form.conv}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Conversão</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                   <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${form.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
                     {form.status === 'Active' ? 'Ativo' : 'Pausado'}
                   </span>
                   <button className="p-2 text-slate-400 hover:text-primary">⚙️</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            🧲 Gatilhos & Popups
          </h3>
          <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-6">
            <div className="flex items-center justify-between">
               <span className="text-sm font-bold text-slate-700">Intenção de Saída</span>
               <div className="w-12 h-6 bg-primary rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
               </div>
            </div>
            <div className="flex items-center justify-between">
               <span className="text-sm font-bold text-slate-700">Popup por Tempo</span>
               <div className="w-12 h-6 bg-slate-200 rounded-full relative">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
               </div>
            </div>
            <div className="pt-4 border-t">
               <p className="text-xs text-slate-500 leading-relaxed">
                 Configure em quantos segundos o popup deve aparecer ou ative o rastreamento de mouse para detectar quando o usuário vai fechar a aba.
               </p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white">
             <h4 className="font-bold mb-2">💡 Dica Pro</h4>
             <p className="text-xs text-slate-400">Popups de intenção de saída para imóveis rurais costumam converter 40% a mais quando oferecem um PDF com o KMZ da fazenda.</p>
          </div>
        </div>
      </div>

      {showEditor && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <header className="p-6 border-b flex justify-between items-center bg-slate-50">
                 <h3 className="font-bold text-xl">Editor de Formulário</h3>
                 <button onClick={() => setShowEditor(false)} className="text-slate-400 hover:text-slate-600">✕</button>
              </header>
              <div className="p-8 space-y-6 overflow-y-auto">
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Nome do Formulário</label>
                    <input type="text" className="w-full border rounded-xl px-4 py-3" placeholder="Ex: Lead Campanha Instagram" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Campos Desejados</label>
                    <div className="grid grid-cols-2 gap-3">
                       {['Nome Completo', 'WhatsApp', 'E-mail', 'Tipo de Interesse', 'Valor Médio', 'Cidade'].map(field => (
                         <div key={field} className="flex items-center gap-2 border p-3 rounded-xl cursor-pointer hover:bg-slate-50">
                            <input type="checkbox" className="w-4 h-4 text-primary" defaultChecked={['Nome Completo', 'WhatsApp'].includes(field)} />
                            <span className="text-sm">{field}</span>
                         </div>
                       ))}
                    </div>
                 </div>
                 <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
                    <span className="text-blue-500">🛡️</span>
                    <p className="text-[10px] text-blue-700">Este formulário já inclui automaticamente o checkbox de consentimento LGPD e política de privacidade da sua imobiliária.</p>
                 </div>
              </div>
              <footer className="p-6 border-t flex justify-end gap-4 bg-slate-50">
                 <button onClick={() => setShowEditor(false)} className="px-6 py-2 font-bold text-slate-500">Cancelar</button>
                 <button onClick={() => setShowEditor(false)} className="bg-primary text-white px-8 py-2 rounded-xl font-bold">Salvar e Publicar</button>
              </footer>
           </div>
        </div>
      )}
    </div>
  );
};
