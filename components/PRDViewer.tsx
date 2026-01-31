
import React from 'react';

export const PRDViewer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-lg border border-slate-100">
      <div className="prose prose-slate prose-lg max-w-none text-slate-700">
        <h1 className="text-4xl font-black text-slate-900 mb-8 border-b pb-6">PRD: Imobzy CRM Imobiliário Unificado</h1>
        
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4 uppercase tracking-wider">A. Resumo Executivo</h2>
          <p className="mb-4">
            O <strong>Imobzy</strong> é um SaaS multi-tenant desenvolvido para revolucionar o mercado imobiliário que atua em frentes híbridas: 
            Urbano, Rural e Lançamentos. O sistema elimina a necessidade de múltiplas ferramentas desconexas (WhatsApp, Excel, Sites, CRMs genéricos) 
            ao unificar todo o fluxo em uma única plataforma.
          </p>
          <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-primary">
            <h4 className="font-bold mb-2">Diferenciais Competitivos:</h4>
            <ul className="list-disc ml-6 space-y-2 text-sm">
              <li><strong>Especialização Rural:</strong> Campos nativos para CAR, CCIR, ITR, tipos de solo e recursos hídricos.</li>
              <li><strong>Inbox Evolution:</strong> Atendimento via WhatsApp no estilo Chatwoot totalmente integrado ao perfil do lead.</li>
              <li><strong>Gerador de LP:</strong> Cada imóvel vira automaticamente uma Landing Page otimizada para anúncios.</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4 uppercase tracking-wider">B. Personas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 border rounded-xl">
               <h4 className="font-bold text-slate-900">Dono da Imobiliária</h4>
               <p className="text-xs text-slate-500">Interesse: Gestão de metas, dashboard de vendas e ROI de marketing.</p>
             </div>
             <div className="p-4 border rounded-xl">
               <h4 className="font-bold text-slate-900">Corretor Rural</h4>
               <p className="text-xs text-slate-500">Interesse: Ficha técnica da fazenda, mapas (KMZ) e documentação CAR/ITR.</p>
             </div>
             <div className="p-4 border rounded-xl">
               <h4 className="font-bold text-slate-900">Atendimento / SDR</h4>
               <p className="text-xs text-slate-500">Interesse: Agilidade no WhatsApp, triagem e roteamento de leads.</p>
             </div>
             <div className="p-4 border rounded-xl">
               <h4 className="font-bold text-slate-900">Super Admin (SaaS)</h4>
               <p className="text-xs text-slate-500">Interesse: Billing, saúde dos tenants e limites de recursos.</p>
             </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4 uppercase tracking-wider">C. Arquitetura & Stack</h2>
          <p className="text-sm mb-4">Proposta de escalabilidade para suportar milhares de tenants e mídia pesada.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="block font-bold text-slate-900">Frontend</span>
              <span className="text-[10px] text-slate-500">Next.js 14 / Tailwind</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="block font-bold text-slate-900">Backend</span>
              <span className="text-[10px] text-slate-500">NestJS (Node.js)</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="block font-bold text-slate-900">Database</span>
              <span className="text-[10px] text-slate-500">PostgreSQL + RLS</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="block font-bold text-slate-900">Messaging</span>
              <span className="text-[10px] text-slate-500">Redis / BullMQ</span>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4 uppercase tracking-wider">D. Integração Evolution API</h2>
          <p className="text-sm mb-4">Fluxo de integração técnica sugerido:</p>
          <div className="space-y-4">
             <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 font-bold text-sm">1</div>
                <div>
                   <h5 className="font-bold text-slate-800 text-sm">Webhook Listener</h5>
                   <p className="text-xs text-slate-500">A Evolution API dispara eventos <code>messages-upsert</code>. Nosso backend processa o JSON e identifica o <code>remoteJid</code>.</p>
                </div>
             </div>
             <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 font-bold text-sm">2</div>
                <div>
                   <h5 className="font-bold text-slate-800 text-sm">Associação de Lead</h5>
                   <p className="text-xs text-slate-500">Sistema busca lead pelo telefone. Se não existir, cria um novo com status "Triagem" vinculado ao Inbox do tenant.</p>
                </div>
             </div>
             <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 font-bold text-sm">3</div>
                <div>
                   <h5 className="font-bold text-slate-800 text-sm">Sincronização em Tempo Real</h5>
                   <p className="text-xs text-slate-500">Uso de WebSockets (Socket.io) para atualizar a tela do corretor instantaneamente ao receber mensagem.</p>
                </div>
             </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4 uppercase tracking-wider">E. Backlog MVP (90 Dias)</h2>
          <ul className="space-y-4 text-sm">
             <li className="flex gap-2">✅ <strong>Tenant Setup:</strong> Isolamento de dados, Auth e Gestão de usuários.</li>
             <li className="flex gap-2">✅ <strong>Imóveis Core:</strong> Cadastro rural/urbano e upload para S3.</li>
             <li className="flex gap-2">✅ <strong>Pipeline Kanban:</strong> Gestão de estágios e drag-and-drop básico.</li>
             <li className="flex gap-2">✅ <strong>WhatsInbox:</strong> Integração mínima com Evolution (enviar/receber texto).</li>
             <li className="flex gap-2">✅ <strong>Site CMS:</strong> Template 01 (Rural) funcional para vitrine.</li>
          </ul>
        </section>

        <section className="mb-12 p-8 bg-red-50 rounded-3xl border border-red-100">
           <h2 className="text-xl font-bold text-red-700 mb-2">F. LGPD Compliance</h2>
           <p className="text-xs text-red-600 mb-4">O sistema deve ser desenhado "Privacy by Design".</p>
           <ul className="list-disc ml-6 space-y-2 text-xs text-slate-600">
              <li><strong>Consentimento:</strong> Checkbox obrigatório em todos os formulários de captura (LPs e Site).</li>
              <li><strong>Data Isolation:</strong> Garantia técnica de que o corretor do Tenant A nunca verá dados do Tenant B (RLS no DB).</li>
              <li><strong>Logs de Auditoria:</strong> Registro de quem acessou/editou cada lead ou imóvel (Quem, Quando, Onde).</li>
              <li><strong>Direito ao Esquecimento:</strong> Função para deleção definitiva de dados de leads a pedido.</li>
           </ul>
        </section>
      </div>
    </div>
  );
};
