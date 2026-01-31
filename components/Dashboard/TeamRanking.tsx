import React from 'react';

interface Broker {
  id: string;
  name: string;
  avatar: string;
  salesVolume: string;
  dealsClosed: number;
  trend: 'up' | 'down' | 'neutral';
}

interface TeamRankingProps {
  brokers: Broker[];
  title: string;
  metricLabel: string;
  colorTheme: string;
}

export const TeamRanking: React.FC<TeamRankingProps> = ({ brokers, title, metricLabel, colorTheme }) => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <button className="text-secondary text-sm hover:text-primary transition-colors">Ver Todos</button>
      </div>
      
      <div className="space-y-4">
        {brokers.map((broker, index) => (
          <div key={broker.id} className="flex items-center gap-4 group hover:bg-slate-50 p-2 rounded-xl transition-colors cursor-pointer">
            {/* Rank Badge */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                index === 0 ? 'bg-yellow-100 text-yellow-600' :
                index === 1 ? 'bg-slate-100 text-slate-600' :
                index === 2 ? 'bg-orange-100 text-orange-600' : 'text-slate-400'
            }`}>
              {index + 1}º
            </div>
            
            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                 <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 text-lg">
                    {broker.avatar}
                 </div>
            </div>
            
            <div className="flex-1">
              <h4 className="font-semibold text-slate-700">{broker.name}</h4>
              <p className="text-xs text-slate-400">{broker.dealsClosed} fechamentos</p>
            </div>
            
            <div className="text-right">
              <p className="font-bold text-slate-800" style={{ color: colorTheme }}>{broker.salesVolume}</p>
              <span className={`text-[10px] font-bold ${
                  broker.trend === 'up' ? 'text-green-500' : 'text-red-500'
              }`}>
                  {broker.trend === 'up' ? '▲ Alta' : '▼ Baixa'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
