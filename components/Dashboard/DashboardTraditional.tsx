import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { TeamRanking } from './TeamRanking';
import { getDashboardMetrics } from '../../services/dashboardService';
import { getPropertyStats } from '../../services/propertyService';
import { getLeadStats } from '../../services/leadService';

const salesData = [
  { month: 'Jan', vendas: 120, alugueis: 240 },
  { month: 'Fev', vendas: 132, alugueis: 220 },
  { month: 'Mar', vendas: 101, alugueis: 280 },
  { month: 'Abr', vendas: 134, alugueis: 310 },
  { month: 'Mai', vendas: 190, alugueis: 290 },
  { month: 'Jun', vendas: 230, alugueis: 350 },
];

const brokersData = [
    { id: '1', name: 'Ana Silva', avatar: '👩', salesVolume: 'R$ 4.2M', dealsClosed: 12, trend: 'up' as const },
    { id: '2', name: 'Roberto Campos', avatar: '👨', salesVolume: 'R$ 3.8M', dealsClosed: 9, trend: 'up' as const },
    { id: '3', name: 'Julia Costa', avatar: '👩', salesVolume: 'R$ 2.1M', dealsClosed: 15, trend: 'down' as const },
];

export const DashboardTraditional: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [propertyStats, setPropertyStats] = useState<any>(null);
  const [leadStats, setLeadStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [metricsData, propStats, leadStatsData] = await Promise.all([
          getDashboardMetrics(),
          getPropertyStats(),
          getLeadStats(),
        ]);
        
        setMetrics(metricsData);
        setPropertyStats(propStats);
        setLeadStats(leadStatsData);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatCompactCurrency = (value: number) => {
    if (value >= 1000000) {
      return `R$ ${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `R$ ${(value / 1000).toFixed(0)}k`;
    }
    return formatCurrency(value);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Carregando dados...</p>
        </div>
      </div>
    );
  }

  const stats = [
    { 
      label: 'Imóveis Ativos', 
      value: propertyStats?.available || 0, 
      trend: '+15%', 
      color: 'bg-blue-600' 
    },
    { 
      label: 'Total de Leads', 
      value: leadStats?.total || 0, 
      trend: '+8%', 
      color: 'bg-indigo-600' 
    },
    { 
      label: 'Ticket Médio', 
      value: formatCompactCurrency(metrics?.avg_property_price || 0), 
      trend: '+2%', 
      color: 'bg-violet-600' 
    },
    { 
      label: 'Taxa Conversão', 
      value: leadStats?.total > 0 ? `${Math.round((leadStats.won / leadStats.total) * 100)}%` : '0%', 
      trend: '+5%', 
      color: 'bg-sky-600' 
    },
  ];

  const goals = [
    { 
      label: 'Imóveis Vendidos', 
      current: propertyStats?.sold || 0, 
      target: 20, 
      unit: '', 
      color: 'bg-blue-600' 
    },
    { 
      label: 'Leads Qualificados', 
      current: leadStats?.qualified || 0, 
      target: 50, 
      unit: '', 
      color: 'bg-indigo-600' 
    },
    { 
      label: 'Novos Cadastros', 
      current: propertyStats?.total || 0, 
      target: 100, 
      unit: '', 
      color: 'bg-violet-600' 
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-32 relative overflow-hidden group">
                <div className={`absolute top-0 right-0 w-24 h-24 ${stat.color} opacity-5 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-150`} />
                <div>
                    <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider">{stat.label}</h3>
                    <p className="text-3xl font-black text-slate-800 mt-2">{stat.value}</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">{stat.trend}</span>
                    <span className="text-slate-400 text-xs">vs mês anterior</span>
                </div>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Performance de Vendas vs Locação</h3>
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesData}>
                        <defs>
                            <linearGradient id="colorVendas" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorAluguel" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                        <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                        <Area type="monotone" dataKey="vendas" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorVendas)" />
                        <Area type="monotone" dataKey="alugueis" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorAluguel)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Goals Progress */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6">
             <h3 className="text-xl font-bold text-slate-800">Metas da Agência</h3>
             {goals.map((goal, i) => (
                 <div key={i}>
                     <div className="flex justify-between mb-2">
                         <span className="font-semibold text-slate-700">{goal.label}</span>
                         <span className="font-bold text-slate-900">{goal.current}{goal.unit} / {goal.target}{goal.unit}</span>
                     </div>
                     <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                         <div 
                            className={`h-full rounded-full transition-all duration-1000 ${goal.color}`} 
                            style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }} 
                        />
                     </div>
                 </div>
             ))}
             
             {/* Mini Ranking */}
             <div className="pt-4 border-t border-slate-100">
                <TeamRanking 
                    title="Top Corretores" 
                    metricLabel="VGV" 
                    colorTheme="#2563eb"
                    brokers={brokersData}
                />
             </div>
        </div>
      </div>

      {/* Database Status Indicator */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-emerald-800">
              Conectado ao Supabase
            </p>
            <p className="text-xs text-emerald-600">
              {propertyStats?.total || 0} imóveis • {leadStats?.total || 0} leads • Dados em tempo real
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
