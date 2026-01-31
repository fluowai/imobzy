import React, { useState } from 'react';
import { useTenant } from '../contexts/TenantContext';
import { AgencyProfile } from '../types';

interface Template {
  id: string;
  name: string;
  type: AgencyProfile;
  image: string; // Emoji placeholder for now, would be screenshot
  description: string;
  features: string[];
  colors: string[];
}

const templates: Template[] = [
  // RURAL TEMPLATES
  {
    id: 't-rural-1',
    name: 'AgroSoberano',
    type: AgencyProfile.RURAL,
    image: '🌾',
    description: 'Design imponente com tons terrosos, focado em grandes extensões de terra e commodities.',
    features: ['Hero Video: Drone em lavoura', 'Mapa de Georreferenciamento', 'Clima em Tempo Real'],
    colors: ['#3f2e00', '#D4Af37']
  },
  {
    id: 't-rural-2',
    name: 'GreenField',
    type: AgencyProfile.RURAL,
    image: '🌿',
    description: 'Clean e sustentável, ideal para propriedades com foco ambiental e reservas legais.',
    features: ['Selo Verde em destaque', 'Galeria de Ecoturismo', 'Integração CAR/ITR'],
    colors: ['#059669', '#ecfdf5']
  },
  {
    id: 't-rural-3',
    name: 'HarasElite',
    type: AgencyProfile.RURAL,
    image: '🐎',
    description: 'Sofisticação para o mundo equestre. Foco em haras, criações e lazer.',
    features: ['Galeria estilo Pinterest', 'Catálogo de Garanhões', 'Agenda de Leilões'],
    colors: ['#78350f', '#fef3c7']
  },
  
  // URBAN TEMPLATES
  {
    id: 't-urban-1',
    name: 'UrbanGlass',
    type: AgencyProfile.TRADITIONAL,
    image: '🏙️',
    description: 'Minimalismo puro com muito vidro e branco. Para imóveis de alto padrão na cidade.',
    features: ['Tour Virtual 360', 'Agendamento Online', 'Calculadora de Financiamento'],
    colors: ['#0f172a', '#ffffff']
  },
  {
    id: 't-urban-2',
    name: 'CityLife',
    type: AgencyProfile.TRADITIONAL,
    image: '🌆',
    description: 'Moderno e vibrante, focado no público jovem e apartamentos compactos/studios.',
    features: ['Mapa de Lifestyle (Bares/Metrô)', 'Filtros rápidos', 'Chat Imobzy'],
    colors: ['#2563eb', '#1e293b']
  },
  {
    id: 't-urban-3',
    name: 'ClassicHome',
    type: AgencyProfile.TRADITIONAL,
    image: '🏡',
    description: 'Tradicional e acolhedor, ideal para casas em condomínio e foco familiar.',
    features: ['Área do Cliente', 'Blog de Decoração', 'Depoimentos em Vídeo'],
    colors: ['#c2410c', '#fff7ed']
  }
];

export const SiteBuilder: React.FC = () => {
  const { niche } = useTenant();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  // Filter templates based on current niche (but maybe show all with tabs?)
  // User asked for "create 6 models", implies seeing them.
  // We will prioritize the niche ones but show all.
  
  const relevantTemplates = templates.filter(t => t.type === niche);
  const otherTemplates = templates.filter(t => t.type !== niche);

  return (
    <div className="space-y-10 animate-fadeIn pb-20">
      <div className="flex justify-between items-end">
        <div>
           <h2 className="text-3xl font-bold text-slate-800">Site Builder & Templates</h2>
           <p className="text-secondary mt-2">Escolha a identidade visual perfeita para sua imobiliária.</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200/50 hover:-translate-y-1 transition-all">
            🚀 Publicar Site
        </button>
      </div>

      {/* Recommended Section */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-700 flex items-center gap-2">
            ⭐ Recomendados para {niche === AgencyProfile.RURAL ? 'Rural' : 'Urbano'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relevantTemplates.map(template => (
                <TemplateCard 
                    key={template.id} 
                    template={template} 
                    isSelected={selectedTemplate === template.id}
                    onSelect={() => setSelectedTemplate(template.id)}
                />
            ))}
        </div>
      </div>

       {/* Other Section */}
       <div className="space-y-6 pt-8 border-t">
        <h3 className="text-xl font-bold text-slate-400 flex items-center gap-2">
            Outros Modelos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-75 hover:opacity-100 transition-opacity">
            {otherTemplates.map(template => (
                <TemplateCard 
                     key={template.id} 
                     template={template} 
                     isSelected={selectedTemplate === template.id}
                     onSelect={() => setSelectedTemplate(template.id)}
                />
            ))}
        </div>
      </div>
    </div>
  );
};

const TemplateCard: React.FC<{ template: Template, isSelected: boolean, onSelect: () => void }> = ({ template, isSelected, onSelect }) => {
    return (
        <div 
            onClick={onSelect}
            className={`group bg-white rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 border-2 ${
                isSelected ? 'border-primary ring-4 ring-primary/20 scale-105 shadow-2xl' : 'border-slate-100 hover:border-slate-300 hover:shadow-xl'
            }`}
        >
            {/* Visual Preview Placeholder */}
            <div className={`h-48 flex items-center justify-center text-6xl relative overflow-hidden`} style={{  backgroundColor: template.colors[1] }}>
                <div className="scale-100 group-hover:scale-110 transition-transform duration-500">
                    {template.image}
                </div>
                {/* Overlay Text */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <span className="text-white font-bold text-shadow">{template.name}</span>
                </div>
            </div>

            <div className="p-6 space-y-4">
                <p className="text-sm text-slate-500 leading-relaxed min-h-[60px]">
                    {template.description}
                </p>
                <div className="space-y-2">
                    {template.features.map(f => (
                        <div key={f} className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                            ✨ {f}
                        </div>
                    ))}
                </div>
                <div className="pt-4 flex items-center justify-between">
                    <div className="flex -space-x-2">
                        {template.colors.map(c => (
                            <div key={c} className="w-6 h-6 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: c }} />
                        ))}
                    </div>
                    <button className={`text-xs font-bold px-4 py-2 rounded-lg transition-colors ${
                        isSelected ? 'bg-primary text-white' : 'text-primary bg-blue-50 group-hover:bg-primary group-hover:text-white'
                    }`}>
                        {isSelected ? 'Selecionado' : 'Selecionar'}
                    </button>
                </div>
            </div>
        </div>
    );
};
