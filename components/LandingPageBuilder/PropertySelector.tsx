import React, { useState } from 'react';
import { Search, MapPin, Home, Sparkles } from 'lucide-react';
import { Property, mockProperties, formatPrice, formatArea } from '../../services/mockPropertyService';

interface PropertySelectorProps {
  onSelectProperty: (property: Property) => void;
}

export function PropertySelector({ onSelectProperty }: PropertySelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'rural' | 'urban'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredProperties = mockProperties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || property.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const handleSelect = (property: Property) => {
    setSelectedId(property.id);
    onSelectProperty(property);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-black mb-2 flex items-center gap-3">
          <Sparkles className="w-8 h-8" />
          Criar Landing Page com IA
        </h2>
        <p className="text-white/80">
          Selecione um imóvel e a IA Groq criará uma landing page profissional em segundos
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por título, cidade ou tipo..."
            className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Type Filter */}
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'Todos', count: mockProperties.length },
            { id: 'rural', label: '🌾 Rural', count: mockProperties.filter(p => p.type === 'rural').length },
            { id: 'urban', label: '🏙️ Urbano', count: mockProperties.filter(p => p.type === 'urban').length },
          ].map(filter => (
            <button
              key={filter.id}
              onClick={() => setFilterType(filter.id as any)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                filterType === filter.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map(property => (
          <div
            key={property.id}
            onClick={() => handleSelect(property)}
            className={`bg-white rounded-xl shadow-sm border overflow-hidden cursor-pointer transition-all hover:shadow-xl hover:-translate-y-1 ${
              selectedId === property.id ? 'ring-4 ring-purple-500 shadow-xl' : ''
            }`}
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-full object-cover transition-transform hover:scale-110"
              />
              <div className="absolute top-3 left-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  property.type === 'rural'
                    ? 'bg-green-500 text-white'
                    : 'bg-blue-500 text-white'
                }`}>
                  {property.type === 'rural' ? '🌾 Rural' : '🏙️ Urbano'}
                </span>
              </div>
              {selectedId === property.id && (
                <div className="absolute inset-0 bg-purple-600/20 flex items-center justify-center">
                  <div className="bg-white rounded-full p-3 shadow-xl">
                    <Sparkles className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
              {/* Category */}
              <div className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                {property.category}
              </div>

              {/* Title */}
              <h3 className="font-bold text-slate-800 text-lg line-clamp-2">
                {property.title}
              </h3>

              {/* Location */}
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" />
                <span>{property.location.city}, {property.location.state}</span>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-3 border-t">
                <div>
                  <div className="text-xs text-slate-500">Área</div>
                  <div className="font-bold text-slate-800">
                    {formatArea(property.area, property.areaUnit)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Preço</div>
                  <div className="font-bold text-emerald-600">
                    {formatPrice(property.price)}
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              {selectedId === property.id && (
                <button className="w-full mt-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2 animate-fadeIn">
                  <Sparkles className="w-5 h-5" />
                  Gerar Landing Page
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProperties.length === 0 && (
        <div className="bg-slate-50 rounded-xl p-12 text-center">
          <Home className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-600 mb-2">
            Nenhum imóvel encontrado
          </h3>
          <p className="text-slate-500">
            Tente ajustar os filtros ou termo de busca
          </p>
        </div>
      )}

      {/* Stats Footer */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-3xl font-black text-purple-600">{mockProperties.length}</div>
            <div className="text-sm text-slate-600 font-semibold">Imóveis Disponíveis</div>
          </div>
          <div>
            <div className="text-3xl font-black text-emerald-600">100%</div>
            <div className="text-sm text-slate-600 font-semibold">Geração Automática</div>
          </div>
          <div>
            <div className="text-3xl font-black text-blue-600">&lt;10s</div>
            <div className="text-sm text-slate-600 font-semibold">Tempo de Geração</div>
          </div>
        </div>
      </div>
    </div>
  );
}
