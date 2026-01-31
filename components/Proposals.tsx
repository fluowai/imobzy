
import React from 'react';
import { Proposal } from '../types';

export const Proposals: React.FC = () => {
  const mockProposals: Proposal[] = [
    { id: 'pr1', leadId: 'l1', propertyId: 'p1', title: 'Contrato de Venda - Fazenda Rio Grande', status: 'SIGNED', value: 15400000, signedDate: '12/10/2023' },
    { id: 'pr2', leadId: 'l2', propertyId: 'p2', title: 'Proposta de Aluguel - Apto Vila Nova', status: 'SENT', value: 12000, sentDate: '24/10/2023' },
    { id: 'pr3', leadId: 'l3', propertyId: 'p3', title: 'Reserva de Unidade - Lançamento Horizon', status: 'DRAFT', value: 850000 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Assinatura Eletrônica</h2>
          <p className="text-secondary text-sm">Contratos e propostas integrados com Clicksign / DocuSign.</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-md">
          + Criar Nova Proposta
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Documento</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Valor</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Data</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {mockProposals.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800 text-sm">{p.title}</p>
                  <p className="text-xs text-slate-400">ID: {p.id}</p>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-600">
                  R$ {p.value.toLocaleString('pt-BR')}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    p.status === 'SIGNED' ? 'bg-emerald-100 text-emerald-700' :
                    p.status === 'SENT' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {p.status === 'SIGNED' ? 'Assinado' : p.status === 'SENT' ? 'Enviado' : 'Rascunho'}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500">
                  {p.signedDate || p.sentDate || '---'}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary font-bold text-xs hover:underline">Ver Detalhes</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
          <h4 className="font-bold text-emerald-800 mb-2">Validade Jurídica</h4>
          <p className="text-sm text-emerald-700">Todos os documentos enviados possuem carimbo de tempo e certificado digital padrão ICP-Brasil, garantindo plena validade legal.</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <h4 className="font-bold text-blue-800 mb-2">Fluxo de Assinatura</h4>
          <p className="text-sm text-blue-700">O lead recebe o link por e-mail ou WhatsApp, assina via token SMS ou biometria facial e você é notificado na hora.</p>
        </div>
      </div>
    </div>
  );
};
