
import React from 'react';
import { AgencyProfile } from '../types';

interface ConfigAgencyProps {
  profile: AgencyProfile;
  setProfile: (profile: AgencyProfile) => void;
}

export const ConfigAgency: React.FC<ConfigAgencyProps> = ({ profile, setProfile }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Perfil da Imobiliária</h2>
        <p className="text-slate-500 mb-8">Defina o foco do seu negócio. Isso mudará todos os campos de cadastro de imóveis e indicadores de BI.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button 
            onClick={() => setProfile(AgencyProfile.TRADITIONAL)}
            className={`p-8 rounded-3xl border-2 transition-all text-left ${
              profile === AgencyProfile.TRADITIONAL 
              ? 'border-primary bg-blue-50/50 ring-4 ring-primary/5' 
              : 'border-slate-100 hover:border-slate-200'
            }`}
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-4">🏙️</div>
            <h4 className="font-bold text-lg text-slate-800 mb-1">Tradicional (Urbana)</h4>
            <p className="text-sm text-slate-500">Casas, apartamentos, terrenos urbanos e locação comercial. Foco em metragem quadrada (m²).</p>
          </button>

          <button 
            onClick={() => setProfile(AgencyProfile.RURAL)}
            className={`p-8 rounded-3xl border-2 transition-all text-left ${
              profile === AgencyProfile.RURAL 
              ? 'border-emerald-500 bg-emerald-50/50 ring-4 ring-emerald-500/5' 
              : 'border-slate-100 hover:border-slate-200'
            }`}
          >
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl mb-4">🚜</div>
            <h4 className="font-bold text-lg text-slate-800 mb-1">Rural (Agro)</h4>
            <p className="text-sm text-slate-500">Fazendas, sítios e áreas produtivas. Suporte a Hectares, Alqueires, CAR, ITR e recursos hídricos.</p>
          </button>
        </div>
      </div>

      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex gap-4">
         <span className="text-2xl">⚠️</span>
         <div>
            <h5 className="font-bold text-amber-800">Nota Importante</h5>
            <p className="text-sm text-amber-700 leading-relaxed">Alterar o perfil da agência não exclui dados existentes, mas pode ocultar campos específicos de um tipo de imóvel que não é o foco atual.</p>
         </div>
      </div>
    </div>
  );
};
