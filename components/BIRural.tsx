
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const dataHectare = [
  { year: '2019', val: 15000 },
  { year: '2020', val: 18500 },
  { year: '2021', val: 24000 },
  { year: '2022', val: 32000 },
  { year: '2023', val: 45000 },
];

export const BIRural: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <p className="text-xs font-bold text-slate-400 uppercase mb-2">Ticket Médio Rural</p>
           <h3 className="text-3xl font-black text-emerald-600">R$ 12.5M</h3>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <p className="text-xs font-bold text-slate-400 uppercase mb-2">Hectares sob Gestão</p>
           <h3 className="text-3xl font-black text-blue-600">45.280 ha</h3>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <p className="text-xs font-bold text-slate-400 uppercase mb-2">Aptidão Predominante</p>
           <h3 className="text-3xl font-black text-orange-600">Soja/Gado</h3>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold mb-8">Valorização Média (Hectare / BRL)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dataHectare}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="val" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
