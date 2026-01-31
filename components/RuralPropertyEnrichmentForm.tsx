import React, { useState } from 'react';
import { RuralPropertyMap } from './RuralPropertyMap';
import { ruralPropertyEnrichmentService, RuralPropertyData } from '../services/ruralPropertyEnrichmentService';
import { MapPin, Search, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export function RuralPropertyEnrichmentForm() {
  const [loading, setLoading] = useState(false);
  const [enrichedData, setEnrichedData] = useState<RuralPropertyData | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  
  // Form inputs
  const [address, setAddress] = useState('');
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [nirf, setNirf] = useState('');
  
  // Manual inputs (can be overridden)
  const [manualCAR, setManualCAR] = useState('');
  const [manualCCIR, setManualCCIR] = useState('');
  const [manualITR, setManualITR] = useState('');
  const [isGeoreferenced, setIsGeoreferenced] = useState(false);

  const handleEnrich = async () => {
    setLoading(true);
    setErrors([]);
    
    try {
      const result = await ruralPropertyEnrichmentService.enrichProperty({
        address: address || undefined,
        coordinates: coordinates || undefined,
        cpfCnpj: cpfCnpj || undefined,
        nirf: nirf || undefined,
      });

      setEnrichedData(result);
      
      // Auto-fill form fields
      if (result.car) setManualCAR(result.car);
      if (result.ccir) setManualCCIR(result.ccir);
      if (result.itr) setManualITR(result.itr);
      if (result.isGeoreferenced !== undefined) setIsGeoreferenced(result.isGeoreferenced);
      if (result.coordinates) setCoordinates(result.coordinates);
      
    } catch (error) {
      setErrors(['Erro ao enriquecer dados. Tente novamente.']);
    } finally {
      setLoading(false);
    }
  };

  const handleGeocodeAddress = async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      const coords = await ruralPropertyEnrichmentService.geocodeAddress(address);
      if (coords) {
        setCoordinates(coords);
      } else {
        setErrors(['Não foi possível encontrar as coordenadas para este endereço']);
      }
    } catch (error) {
      setErrors(['Erro ao geocodificar endereço']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-black mb-2">🌾 Cadastro de Propriedade Rural</h1>
        <p className="text-white/80">Sistema inteligente com preenchimento automático via APIs governamentais</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Form Inputs */}
        <div className="space-y-6">
          
          {/* Address Input */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#4338ca]" />
              Localização
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Endereço da Propriedade
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ex: Fazenda Santa Maria, Goiás, GO"
                    className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                  />
                  <button
                    onClick={handleGeocodeAddress}
                    disabled={loading || !address}
                    className="px-4 py-3 bg-[#4338ca] text-white rounded-lg hover:bg-[#3730a3] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {coordinates && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-emerald-700 mb-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="font-semibold text-sm">Coordenadas Encontradas</span>
                  </div>
                  <div className="text-sm text-emerald-600">
                    Lat: {coordinates.lat.toFixed(6)} | Lng: {coordinates.lng.toFixed(6)}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Owner Data */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              👤 Dados do Proprietário
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  CPF/CNPJ do Titular
                </label>
                <input
                  type="text"
                  value={cpfCnpj}
                  onChange={(e) => setCpfCnpj(e.target.value)}
                  placeholder="000.000.000-00"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  NIRF (Número do Imóvel na Receita Federal)
                </label>
                <input
                  type="text"
                  value={nirf}
                  onChange={(e) => setNirf(e.target.value)}
                  placeholder="Opcional"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                />
              </div>
            </div>
          </div>

          {/* Auto-Enrich Button */}
          <button
            onClick={handleEnrich}
            disabled={loading || (!address && !coordinates)}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold py-4 px-6 rounded-xl hover:from-emerald-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Buscando dados...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                🚀 Preencher Automaticamente
              </>
            )}
          </button>

          {/* Errors */}
          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-red-700 mb-2">
                <AlertCircle className="w-4 h-4" />
                <span className="font-semibold text-sm">Erros Encontrados</span>
              </div>
              <ul className="text-sm text-red-600 list-disc list-inside">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Documentation & Legalization */}
          <div className="bg-slate-900 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              📄 Documentação e Legalização
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  CAR (CAD. AMB. RURAL)
                </label>
                <input
                  type="text"
                  value={manualCAR}
                  onChange={(e) => setManualCAR(e.target.value)}
                  placeholder="Auto-preenchido"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  CCIR
                </label>
                <input
                  type="text"
                  value={manualCCIR}
                  onChange={(e) => setManualCCIR(e.target.value)}
                  placeholder="Auto-preenchido"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  ITR
                </label>
                <input
                  type="text"
                  value={manualITR}
                  onChange={(e) => setManualITR(e.target.value)}
                  placeholder="Auto-preenchido"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <input
                type="checkbox"
                id="georeferenced"
                checked={isGeoreferenced}
                onChange={(e) => setIsGeoreferenced(e.target.checked)}
                className="w-5 h-5 text-[#4338ca] border-slate-700 rounded focus:ring-[#4338ca]"
              />
              <label htmlFor="georeferenced" className="text-white font-semibold">
                Georreferenciado
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Map */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              🗺️ Visualização e Limites
            </h2>
            
            <RuralPropertyMap
              center={coordinates || undefined}
              polygon={enrichedData?.polygon}
              editable={true}
              onPolygonComplete={(polygon) => {
                setEnrichedData((prev) => ({
                  ...prev,
                  polygon,
                  isGeoreferenced: true,
                }));
                setIsGeoreferenced(true);
              }}
              onCenterChange={(newCenter) => {
                setCoordinates(newCenter);
              }}
            />
          </div>

          {/* Enriched Data Summary */}
          {enrichedData && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-emerald-800 mb-4">
                ✅ Dados Enriquecidos
              </h3>
              <dl className="space-y-2 text-sm">
                {enrichedData.municipality && (
                  <div className="flex justify-between">
                    <dt className="font-semibold text-emerald-700">Município:</dt>
                    <dd className="text-emerald-600">{enrichedData.municipality}</dd>
                  </div>
                )}
                {enrichedData.state && (
                  <div className="flex justify-between">
                    <dt className="font-semibold text-emerald-700">Estado:</dt>
                    <dd className="text-emerald-600">{enrichedData.state}</dd>
                  </div>
                )}
                {enrichedData.area && (
                  <div className="flex justify-between">
                    <dt className="font-semibold text-emerald-700">Área:</dt>
                    <dd className="text-emerald-600">{enrichedData.area} ha</dd>
                  </div>
                )}
                {enrichedData.owner && (
                  <div className="flex justify-between">
                    <dt className="font-semibold text-emerald-700">Titular:</dt>
                    <dd className="text-emerald-600">{enrichedData.owner}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
