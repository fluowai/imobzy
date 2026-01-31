import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TeamRanking } from './TeamRanking';

const safraData = [
  { culture: 'Soja', area: 12000, color: '#fbbf24' },
  { culture: 'Milho', area: 8500, color: '#f59e0b' },
  { culture: 'Pecuária', area: 25000, color: '#10b981' },
];

const brokersRural = [
    { id: '1', name: 'João Fazendeiro', avatar: '🤠', salesVolume: 'R$ 45.2M', dealsClosed: 2, trend: 'up' as const },
    { id: '2', name: 'Maria Agrônoma', avatar: '👩‍🌾', salesVolume: 'R$ 28.5M', dealsClosed: 4, trend: 'up' as const },
    { id: '3', name: 'Pedro Terra', avatar: '🚜', salesVolume: 'R$ 12.0M', dealsClosed: 1, trend: 'neutral' as const },
];

const radarData = [
    { subject: 'Vistoria', A: 120, fullMark: 150 },
    { subject: 'Laudo', A: 98, fullMark: 150 },
    { subject: 'Negociação', A: 86, fullMark: 150 },
    { subject: 'Jurídico', A: 99, fullMark: 150 },
    { subject: 'Fechamento', A: 85, fullMark: 150 },
    { subject: 'Pós-Venda', A: 65, fullMark: 150 },
  ];

export const DashboardRural: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
       {/* Top Stats - High Values */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
           { label: 'VGV Safra', value: 'R$ 145M', trend: 'R$ 12M em negociação', color: 'bg-emerald-600' },
           { label: 'Área Negociada', value: '12.500 ha', trend: '+2 fazendas', color: 'bg-green-600' },
           { label: 'Ticket Médio', value: 'R$ 15M', trend: 'Alta Liquidez', color: 'bg-lime-600' },
           { label: 'Conversão', value: '3.2%', trend: 'Ciclo Longo', color: 'bg-teal-600' },
        ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-lg shadow-emerald-900/5 border border-emerald-100 flex flex-col justify-between h-36 relative overflow-hidden group">
                <div className={`absolute top-0 right-0 w-32 h-32 ${stat.color} opacity-10 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-125`} />
                <div>
                    <h3 className="text-emerald-800/60 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                        {i === 0 ? '💰' : i === 1 ? '🚜' : i === 2 ? '📊' : '🎯'} {stat.label}
                    </h3>
                    <p className="text-4xl font-black text-emerald-950 mt-3 tracking-tight">{stat.value}</p>
                </div>
                <div className="flex items-center gap-2 mt-4">
                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-emerald-200">{stat.trend}</span>
                </div>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Safra Chart */}
         <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-emerald-50 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-50 -mr-20 -mt-20 pointer-events-none" />
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-emerald-950">Distribuição no Funil por Cultura</h3>
                <select className="bg-emerald-50 text-emerald-800 text-sm font-bold px-4 py-2 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 cursor-pointer">
                    <option>Safra 2024/25</option>
                    <option>Safra 2023/24</option>
                </select>
             </div>
             
             <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={safraData} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#ecfdf5" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="culture" type="category" axisLine={false} tickLine={false} tick={{fill: '#064e3b', fontWeight: 'bold'}} width={80} />
                        <Tooltip cursor={{fill: '#ecfdf5'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                        <Bar dataKey="area" fill="#10b981" radius={[0, 10, 10, 0]} barSize={40}>
                            {safraData.map((entry, index) => (
                                <cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
             </div>
         </div>

         {/* Radar & KPIs */}
         <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-50 flex flex-col gap-6">
            <h3 className="text-xl font-bold text-emerald-950 text-center">Eficiência Operacional</h3>
            <div className="h-64 -mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} hide />
                    <Radar name="Agência" dataKey="A" stroke="#059669" strokeWidth={3} fill="#10b981" fillOpacity={0.3} />
                    <Tooltip />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
            
            <div className="border-t border-slate-100 pt-6">
                <TeamRanking 
                    title="Top Brokers (Agro)" 
                    metricLabel="VGV" 
                    colorTheme="#059669"
                    brokers={brokersRural}
                />
            </div>
         </div>
      </div>
    </div>
  );
};
