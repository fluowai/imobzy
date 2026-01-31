
import React from 'react';

export const TextEditor: React.FC = () => {
  return (
    <div className="h-full flex flex-col gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Editor de Minutas</h2>
          <p className="text-secondary text-sm">Crie e edite seus modelos de contrato.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-6 py-2 bg-slate-100 rounded-xl font-bold text-sm">Salvar Modelo</button>
           <button className="px-6 py-2 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-200">Exportar para Assinatura</button>
        </div>
      </div>

      <div className="flex-1 flex gap-8">
        <div className="flex-1 bg-white p-12 rounded-3xl shadow-lg border border-slate-100 overflow-y-auto max-h-[700px]">
          <div className="max-w-3xl mx-auto prose prose-slate">
            <h2 className="text-center">CONTRATO DE COMPRA E VENDA DE IMÓVEL RURAL</h2>
            <p className="text-sm">Pelo presente instrumento particular, as partes...</p>
            <p className="bg-yellow-100 border-l-4 border-yellow-400 p-2 text-xs font-mono">
              [VENDEDOR_NOME], portador do CPF [VENDEDOR_CPF], residente em [VENDEDOR_ENDERECO]...
            </p>
            <p className="mt-8">O imóvel objeto deste contrato é a Fazenda [IMOVEL_NOME], com área total de [IMOVEL_AREA] hectares...</p>
          </div>
        </div>

        <div className="w-80 bg-white p-6 rounded-3xl border shadow-sm shrink-0">
          <h4 className="font-bold text-slate-800 mb-4">Variáveis Disponíveis</h4>
          <div className="space-y-3">
            {['Vendedor Nome', 'Comprador CPF', 'Imóvel Área', 'Valor Total', 'Data Assinatura'].map(v => (
              <div key={v} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border text-xs font-medium group cursor-pointer hover:bg-primary/5 transition-colors">
                <span>{v}</span>
                <span className="text-primary opacity-0 group-hover:opacity-100 font-bold">+ Inserir</span>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100">
             <p className="text-[10px] text-blue-700 font-medium leading-relaxed italic">
               Dica: Use colchetes [] para definir variáveis personalizadas que serão preenchidas automaticamente ao gerar uma proposta para um lead.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
