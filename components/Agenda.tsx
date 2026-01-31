
import React from 'react';

export const Agenda: React.FC = () => {
  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const appointments = [
    { day: 'Ter', time: '10:00', title: 'Visita: Fazenda Alvorada', lead: 'Marcos Vinícius' },
    { day: 'Qui', time: '14:30', title: 'Reunião: Contrato Urban Lux', lead: 'Dra. Helena' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Calendário de Visitas</h2>
        <div className="flex gap-2">
          <button className="bg-white border px-4 py-2 rounded-xl text-sm font-bold">Hoje</button>
          <button className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold shadow-md shadow-blue-200">+ Novo Agendamento</button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-4">
        {days.map((day) => (
          <div key={day} className="flex flex-col gap-4">
            <div className="bg-white p-3 rounded-xl border text-center">
              <span className="text-xs font-bold uppercase text-slate-400">{day}</span>
              <p className="text-xl font-black text-slate-800">--</p>
            </div>
            <div className="flex-1 bg-slate-50 rounded-2xl p-2 min-h-[400px] border border-dashed border-slate-200">
              {appointments.filter(a => a.day === day).map((apt, i) => (
                <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-l-4 border-l-primary mb-2">
                  <p className="text-[10px] font-bold text-primary mb-1">{apt.time}</p>
                  <p className="text-xs font-bold text-slate-800 leading-tight mb-2">{apt.title}</p>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center text-[8px]">👤</div>
                    <span className="text-[10px] text-slate-500 truncate">{apt.lead}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
