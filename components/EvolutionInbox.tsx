
import React, { useState } from 'react';

export const EvolutionInbox: React.FC = () => {
  const [activeChat, setActiveChat] = useState<string | null>('chat1');

  const chats = [
    { id: 'chat1', name: 'Marcos Vinícius', lastMsg: 'Gostaria de agendar uma visita na Fazenda Santa Maria.', time: '14:20', unread: 2, status: 'Interested' },
    { id: 'chat2', name: 'Dra. Helena', lastMsg: 'A documentação está em dia?', time: '12:05', unread: 0, status: 'Qualified' },
    { id: 'chat3', name: 'Construtora Exemplo', lastMsg: 'Enviamos o catálogo do novo lançamento.', time: 'Ontem', unread: 0, status: 'Negotiating' },
  ];

  return (
    <div className="h-full bg-white rounded-3xl shadow-sm border flex overflow-hidden">
      {/* Sidebar de Chats */}
      <div className="w-96 border-r flex flex-col bg-slate-50/50">
        <div className="p-6 border-b bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-slate-800">Mensagens</h3>
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full">Evolution API</span>
          </div>
          <input type="text" placeholder="Buscar conversas..." className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.map(chat => (
            <div 
              key={chat.id}
              onClick={() => setActiveChat(chat.id)}
              className={`p-4 border-b cursor-pointer transition-all ${activeChat === chat.id ? 'bg-white border-l-4 border-l-primary' : 'hover:bg-slate-100'}`}
            >
              <div className="flex justify-between mb-1">
                <span className="font-bold text-slate-800">{chat.name}</span>
                <span className="text-[10px] text-slate-400 font-medium">{chat.time}</span>
              </div>
              <p className="text-sm text-slate-500 truncate w-64">{chat.lastMsg}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded uppercase">{chat.status}</span>
                {chat.unread > 0 && <span className="bg-primary text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold">{chat.unread}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Janela de Chat */}
      {activeChat ? (
        <div className="flex-1 flex flex-col bg-slate-50">
          <header className="h-20 bg-white border-b flex items-center justify-between px-8 shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-bold text-slate-500 border-2 border-white shadow-sm">MV</div>
              <div>
                <h4 className="font-bold text-slate-800">Marcos Vinícius</h4>
                <p className="text-xs text-green-500 font-medium">Online (via WhatsApp)</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-200">Ver Lead</button>
              <button className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700">Encerrar Turno</button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-8 space-y-6">
             <div className="flex justify-start">
               <div className="max-w-[70%] bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 text-sm">
                 <p className="text-slate-700 mb-1">Olá, vi o anúncio da Fazenda Rio Grande no site de vocês. Qual a localização exata?</p>
                 <span className="text-[10px] text-slate-400">14:15</span>
               </div>
             </div>
             <div className="flex justify-end">
               <div className="max-w-[70%] bg-primary p-4 rounded-2xl rounded-tr-none shadow-lg text-sm text-white">
                 <p className="mb-1">Boa tarde Marcos! Ela fica a 45km de Uberaba pela BR-050. Deseja receber o KMZ pelo WhatsApp?</p>
                 <span className="text-[10px] text-blue-100">14:18</span>
               </div>
             </div>
             <div className="flex justify-center">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 bg-slate-200/50 px-3 py-1 rounded-full">Lead movido para Qualificação</span>
             </div>
             <div className="flex justify-start">
               <div className="max-w-[70%] bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 text-sm">
                 <p className="text-slate-700 mb-1">Sim, por favor. Pode enviar agora!</p>
                 <span className="text-[10px] text-slate-400">14:20</span>
               </div>
             </div>
          </div>

          <div className="p-6 bg-white border-t shrink-0">
             <div className="flex gap-4 items-center">
               <button className="text-slate-400 hover:text-primary transition-colors text-2xl">📎</button>
               <input type="text" placeholder="Escreva sua mensagem aqui..." className="flex-1 bg-slate-100 border-none rounded-2xl px-6 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" />
               <button className="bg-primary text-white w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
                 ✈️
               </button>
             </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-4">
          <span className="text-6xl">💬</span>
          <p className="text-lg font-medium">Selecione uma conversa para começar</p>
        </div>
      )}

      {/* Painel Lateral de Info */}
      <div className="w-80 border-l bg-slate-50/30 p-6 hidden xl:block">
         <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            ℹ️ Contexto do Lead
         </h4>
         <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
               <p className="text-[10px] uppercase font-bold text-slate-400 mb-2">Imóvel de Interesse</p>
               <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                     <img src="https://picsum.photos/seed/rural1/50/50" alt="thumb" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700 truncate w-32">Fazenda Rio Grande</p>
                    <p className="text-[10px] text-primary font-bold">R$ 15.4M</p>
                  </div>
               </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
               <p className="text-[10px] uppercase font-bold text-slate-400 mb-3">Histórico Rápido</p>
               <ul className="space-y-3">
                  <li className="text-[11px] flex items-start gap-2">
                     <span className="text-primary mt-0.5">●</span>
                     <div>
                        <p className="font-bold text-slate-700">Origem: Google Ads</p>
                        <p className="text-slate-500">Campanha: "Fazendas MG"</p>
                     </div>
                  </li>
                  <li className="text-[11px] flex items-start gap-2">
                     <span className="text-emerald-500 mt-0.5">●</span>
                     <div>
                        <p className="font-bold text-slate-700">Acessou Landing Page</p>
                        <p className="text-slate-500">Há 15 minutos</p>
                     </div>
                  </li>
               </ul>
            </div>
            <button className="w-full bg-white border border-primary text-primary font-bold py-3 rounded-xl hover:bg-primary hover:text-white transition-all">
               Agendar Visita
            </button>
         </div>
      </div>
    </div>
  );
};
