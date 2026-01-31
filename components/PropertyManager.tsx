
import React, { useState, useEffect } from 'react';
import { Property, PropertyType, RuralDetails, AgencyProfile } from '../types';
import { generatePropertyDescription } from '../services/aiService';

interface PropertyManagerProps {
  agencyProfile: AgencyProfile;
}

const areaUnits = [
  { id: 'ha', name: 'Hectare (ha)', factor: 1, desc: 'Padrão técnico (10.000m²)' },
  { id: 'alp', name: 'Alq. Paulista', factor: 2.42, desc: '24.200m²' },
  { id: 'alm', name: 'Alq. Mineiro', factor: 4.84, desc: '48.400m²' },
  { id: 'acre', name: 'Acre', factor: 0.4047, desc: '4.046m²' },
  { id: 'm2', name: 'Metro Quadrado', factor: 0.0001, desc: '1m²' },
];

export const PropertyManager: React.FC<PropertyManagerProps> = ({ agencyProfile }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState('ha');
  const [inputValue, setInputValue] = useState<number>(0);
  const [calculatedHa, setCalculatedHa] = useState<number>(0);
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateDescription = async () => {
    setIsGenerating(true);
    try {
        const generated = await generatePropertyDescription({
            title: 'Nova Propriedade', // In real app, capture from inputs
            classification: 'Fazenda', // In real app, capture from inputs
            area: inputValue,
            unit: areaUnits.find(u => u.id === selectedUnit)?.name || '',
            topography: 'Plana', // Mock for now
        });
        setDescription(generated);
    } catch (error) {
        console.error(error);
    } finally {
        setIsGenerating(false);
    }
  };

  // Auto-conversion logic
  useEffect(() => {
    const unit = areaUnits.find(u => u.id === selectedUnit);
    if (unit) {
      setCalculatedHa(inputValue * unit.factor);
    }
  }, [inputValue, selectedUnit]);

  const ruralClassifications = [
    'Fazenda', 'Sítio', 'Chácara', 'Estância', 'Haras', 'Granja', 
    'Agropecuária', 'Gleba', 'Área Produtiva', 'Reserva Legal'
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Cadastro de Imóveis</h2>
          <p className="text-secondary text-sm">
            Foco atual: <strong className="text-primary">{agencyProfile === AgencyProfile.RURAL ? 'RURAL' : 'TRADICIONAL'}</strong>
          </p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
        >
          + Cadastrar {agencyProfile === AgencyProfile.RURAL ? 'Propriedade Rural' : 'Imóvel'}
        </button>
      </div>

      {/* Grid de Imóveis Simplificado para o exemplo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 text-center gap-4">
           <div className="text-4xl">🏘️</div>
           <p className="text-sm">Os imóveis cadastrados aparecerão aqui.</p>
        </div>
      </div>

      {/* Modal de Cadastro Avançado */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-5xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-slideUp">
             <header className="px-10 py-6 border-b flex justify-between items-center bg-slate-50 shrink-0">
                <div className="flex items-center gap-4">
                   <h3 className="font-bold text-2xl text-slate-800">Novo Cadastro Rural</h3>
                   <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">PADRÃO AGRO</span>
                </div>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 text-2xl">✕</button>
             </header>

             <div className="flex-1 overflow-y-auto p-10 space-y-12">
                {/* Seção 1: Classificação e Título */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Classificação da Propriedade</label>
                      <select className="w-full border-2 border-slate-100 rounded-2xl px-4 py-3 bg-white focus:border-primary outline-none">
                         {ruralClassifications.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Título do Anúncio</label>
                      <input type="text" className="w-full border-2 border-slate-100 rounded-2xl px-4 py-3 focus:border-primary outline-none" placeholder="Ex: Fazenda Santa Fé - Gado de Corte" />
                   </div>
                </div>

                {/* Seção 2: Medidas */}
                <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100">
                   <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                     📐 Medidas e Conversão <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded">Auto-Calculado</span>
                   </h4>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Medida de Entrada</label>
                        <select 
                          value={selectedUnit}
                          onChange={(e) => setSelectedUnit(e.target.value)}
                          className="w-full border-2 border-white rounded-2xl px-4 py-3 shadow-sm bg-white outline-none"
                        >
                          {areaUnits.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Valor na Medida</label>
                        <input 
                          type="number" 
                          value={inputValue}
                          onChange={(e) => setInputValue(Number(e.target.value))}
                          className="w-full border-2 border-white rounded-2xl px-4 py-3 shadow-sm bg-white outline-none" 
                        />
                      </div>
                      <div className="bg-white p-4 rounded-2xl border-2 border-emerald-500/20 flex flex-col justify-center">
                         <p className="text-[10px] font-bold text-slate-400 uppercase">Total em Hectares (ha)</p>
                         <p className="text-2xl font-black text-emerald-600">{calculatedHa.toFixed(2)} ha</p>
                      </div>
                   </div>
                   <p className="mt-4 text-[11px] text-slate-500 italic">
                     * O Imobzy armazena todas as medidas em <strong>Hectares</strong> para precisão técnica, mas você pode visualizar na medida preferencial do seu cliente.
                   </p>
                </div>

                {/* Seção 3: Características da Terra */}
                <div className="space-y-6">
                   <h4 className="font-bold text-slate-800 border-l-4 border-primary pl-4">🧭 Características Técnicas</h4>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-slate-700">Topografia</label>
                         <select className="w-full border-2 border-slate-100 rounded-2xl px-4 py-3 outline-none">
                            <option>Plana</option>
                            <option>Levemente Ondulada</option>
                            <option>Ondulada</option>
                            <option>Montanhosa</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-slate-700">Textura do Solo</label>
                         <input type="text" className="w-full border-2 border-slate-100 rounded-2xl px-4 py-3" placeholder="Ex: Argiloso (35% argila)" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-slate-700">Índice Pluviométrico (mm/ano)</label>
                         <input type="number" className="w-full border-2 border-slate-100 rounded-2xl px-4 py-3" placeholder="Ex: 1800" />
                      </div>
                   </div>
                </div>

                {/* Seção 4: Recursos Hídricos & Infra */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="space-y-4">
                      <h4 className="font-bold text-slate-800">💧 Recursos Hídricos</h4>
                      <div className="flex flex-wrap gap-2">
                         {['Rio', 'Nascente', 'Represa', 'Poço Artesiano', 'Outorga'].map(item => (
                           <button key={item} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-600 hover:bg-primary hover:text-white transition-all">+ {item}</button>
                         ))}
                      </div>
                   </div>
                   <div className="space-y-4">
                      <h4 className="font-bold text-slate-800">🚜 Infraestrutura</h4>
                      <div className="flex flex-wrap gap-2">
                         {['Sede', 'Curral', 'Balança', 'Galpão', 'Paiol', 'Confinamento'].map(item => (
                           <button key={item} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-600 hover:bg-primary hover:text-white transition-all">+ {item}</button>
                         ))}
                      </div>
                   </div>
                </div>

                {/* Seção 4.5: Descrição com IA */}
                <div className="space-y-4 bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-[32px] border border-indigo-100">
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-bold text-indigo-900 flex items-center gap-2">
                                ✨ Descrição Inteligente
                                <span className="bg-indigo-200 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full">BETA AI</span>
                            </h4>
                            <p className="text-xs text-indigo-600 mt-1">Gere descrições persuasivas automaticamente com base nos dados acima.</p>
                        </div>
                        <button 
                            onClick={handleGenerateDescription}
                            disabled={isGenerating}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 transition-all ${
                                isGenerating 
                                ? 'bg-indigo-300 text-white cursor-wait' 
                                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-1'
                            }`}
                        >
                            {isGenerating ? (
                                <>
                                    <span className="animate-spin">⚡</span> Gerando...
                                </>
                            ) : (
                                <>
                                    <span>✨</span> Gerar com IA
                                </>
                            )}
                        </button>
                    </div>
                    <textarea 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full h-40 border-2 border-white bg-white/60 rounded-2xl p-4 text-sm text-slate-700 focus:border-indigo-400 focus:bg-white transition-all outline-none resize-none"
                        placeholder="A descrição gerada pela Inteligência Artificial aparecerá aqui. Você pode editá-la livremente."
                    />
                </div>

                {/* Seção 5: Documentação (BR) */}
                <div className="space-y-6 bg-slate-900 p-10 rounded-[40px] text-white">
                   <h4 className="font-bold text-lg mb-6">📄 Documentação e Legalização</h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase text-slate-400">CAR (Cad. Amb. Rural)</label>
                         <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm outline-none focus:bg-white/20" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase text-slate-400">CCIR</label>
                         <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm outline-none focus:bg-white/20" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase text-slate-400">ITR</label>
                         <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm outline-none focus:bg-white/20" />
                      </div>
                      <div className="flex items-end pb-1">
                         <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 rounded border-none bg-white/20 text-primary" />
                            <span className="text-xs font-bold">Georreferenciado</span>
                         </label>
                      </div>
                   </div>
                </div>
             </div>

             <footer className="px-10 py-8 border-t bg-slate-50 flex justify-end gap-6 shrink-0">
                <button onClick={() => setShowModal(false)} className="px-8 py-3 font-bold text-slate-500 hover:text-slate-800 transition-colors">Cancelar</button>
                <button className="bg-primary text-white px-12 py-3 rounded-2xl font-bold hover:shadow-xl hover:shadow-blue-200 transition-all">Salvar Propriedade Rural</button>
             </footer>
          </div>
        </div>
      )}
    </div>
  );
};
