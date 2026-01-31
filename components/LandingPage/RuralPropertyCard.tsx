import React from 'react';

interface RuralData {
  area_total?: string;
  soil_type?: string;
  topography?: string;
  water_resources?: string[];
  car_number?: string;
  improvements?: string[];
  pasture?: {
    formed?: string;
    native?: string;
    type?: string;
  };
  agriculture?: string[];
  livestock_capacity?: string;
  access?: {
    road_type?: string;
    distance_city?: string;
    distance_highway?: string;
  };
  electricity?: boolean;
  documentation?: string;
}

interface RuralPropertyCardProps {
  data: RuralData;
}

export const RuralPropertyCard: React.FC<RuralPropertyCardProps> = ({ data }) => {
  const dataItems = [
    {
      icon: '🌾',
      label: 'Área Total',
      value: data.area_total,
      show: !!data.area_total,
    },
    {
      icon: '🏞️',
      label: 'Solo',
      value: data.soil_type,
      show: !!data.soil_type,
    },
    {
      icon: '⛰️',
      label: 'Topografia',
      value: data.topography,
      show: !!data.topography,
    },
    {
      icon: '💧',
      label: 'Recursos Hídricos',
      value: data.water_resources?.join(', '),
      show: !!data.water_resources && data.water_resources.length > 0,
    },
    {
      icon: '📄',
      label: 'CAR',
      value: data.car_number,
      show: !!data.car_number,
    },
    {
      icon: '🏡',
      label: 'Benfeitorias',
      value: data.improvements?.join(', '),
      show: !!data.improvements && data.improvements.length > 0,
    },
    {
      icon: '🌱',
      label: 'Pastagem Formada',
      value: data.pasture?.formed,
      show: !!data.pasture?.formed,
    },
    {
      icon: '🌿',
      label: 'Tipo de Pasto',
      value: data.pasture?.type,
      show: !!data.pasture?.type,
    },
    {
      icon: '🌽',
      label: 'Agricultura',
      value: data.agriculture?.join(', '),
      show: !!data.agriculture && data.agriculture.length > 0,
    },
    {
      icon: '🐄',
      label: 'Capacidade Pecuária',
      value: data.livestock_capacity,
      show: !!data.livestock_capacity,
    },
    {
      icon: '🛣️',
      label: 'Acesso',
      value: data.access?.road_type,
      show: !!data.access?.road_type,
    },
    {
      icon: '📍',
      label: 'Distância Cidade',
      value: data.access?.distance_city,
      show: !!data.access?.distance_city,
    },
    {
      icon: '⚡',
      label: 'Energia Elétrica',
      value: data.electricity ? 'Sim' : 'Não',
      show: data.electricity !== undefined,
    },
    {
      icon: '✅',
      label: 'Documentação',
      value: data.documentation,
      show: !!data.documentation,
    },
  ].filter(item => item.show);

  if (dataItems.length === 0) return null;

  return (
    <div className="w-full bg-gradient-to-br from-emerald-50 to-green-50 py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-800 mb-4">
            📊 Dados da Propriedade
          </h2>
          <p className="text-lg text-slate-600">
            Informações técnicas e características completas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dataItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-emerald-100"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl flex-shrink-0">{item.icon}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-1">
                    {item.label}
                  </h3>
                  <p className="text-lg font-bold text-slate-800 break-words">
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Cards */}
        {data.pasture && (data.pasture.formed || data.pasture.native) && (
          <div className="mt-8 bg-white rounded-2xl p-8 shadow-sm border border-emerald-100">
            <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
              <span>🌾</span>
              Detalhes de Pastagem
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.pasture.formed && (
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Pastagem Formada
                  </p>
                  <p className="text-xl font-bold text-emerald-600">
                    {data.pasture.formed}
                  </p>
                </div>
              )}
              {data.pasture.native && (
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Pastagem Nativa
                  </p>
                  <p className="text-xl font-bold text-emerald-600">
                    {data.pasture.native}
                  </p>
                </div>
              )}
              {data.pasture.type && (
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Tipo de Capim
                  </p>
                  <p className="text-xl font-bold text-emerald-600">
                    {data.pasture.type}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {data.access && (
          <div className="mt-8 bg-white rounded-2xl p-8 shadow-sm border border-emerald-100">
            <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
              <span>🗺️</span>
              Localização e Acesso
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.access.road_type && (
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Tipo de Estrada
                  </p>
                  <p className="text-xl font-bold text-blue-600">
                    {data.access.road_type}
                  </p>
                </div>
              )}
              {data.access.distance_city && (
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Distância da Cidade
                  </p>
                  <p className="text-xl font-bold text-blue-600">
                    {data.access.distance_city}
                  </p>
                </div>
              )}
              {data.access.distance_highway && (
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase mb-2">
                    Distância da Rodovia
                  </p>
                  <p className="text-xl font-bold text-blue-600">
                    {data.access.distance_highway}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
