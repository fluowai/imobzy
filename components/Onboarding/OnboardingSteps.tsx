import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTenant } from '../../contexts/TenantContext';
import { AgencyProfile } from '../../types';

export const OnboardingSteps: React.FC = () => {
  const { setNiche, setTenantName } = useTenant();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const handleSelectNiche = (niche: AgencyProfile) => {
    setIsLoading(true);
    setNiche(niche);
    
    // Simulate API call to create tenant
    setTimeout(() => {
        // Here we would typically call: await api.post('/tenants', { niche, ... });
        // And then login the user automatically.
        navigate('/');
    }, 1500);
  };

  if (isLoading) {
      return (
          <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-bold mb-2">Criando sua Imobiliária...</h2>
              <p className="text-slate-400 text-sm">Configurando banco de dados e ambiente</p>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl w-full z-10 space-y-12 text-center animate-fadeIn">
        <div className="space-y-4">
            <h1 className="text-5xl font-black tracking-tight bg-gradient-to-r from-blue-200 to-emerald-200 bg-clip-text text-transparent">
                Bem-vindo ao Imobzy
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Para começarmos, precisamos entender o foco da sua imobiliária. 
                O sistema irá se adaptar automaticamente à sua escolha.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* RURAL OPTION */}
            <div 
                onClick={() => handleSelectNiche(AgencyProfile.RURAL)}
                className="group relative bg-[#0f172a]/50 border border-white/5 hover:border-emerald-500/50 rounded-[40px] p-8 cursor-pointer transition-all hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/20"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/0 to-emerald-500/10 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 space-y-6">
                    <div className="w-24 h-24 bg-emerald-900/30 rounded-full flex items-center justify-center text-5xl mx-auto group-hover:bg-emerald-500 transition-colors">
                        🚜
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-emerald-100">Imobiliária Rural</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Especializada em fazendas, sítios, haras e grandes glebas de terra.
                            Inclui análise de solo, topografia, CAR, GEO, ITR e recursos hídricos.
                        </p>
                    </div>
                    <ul className="text-left text-xs text-slate-500 space-y-2 pl-4">
                        <li className="flex items-center gap-2">✅ Conversão de Hectares/Alqueires</li>
                        <li className="flex items-center gap-2">✅ CRM focado em Agro</li>
                        <li className="flex items-center gap-2">✅ Templates visuais rústicos</li>
                    </ul>
                </div>
            </div>

            {/* URBAN OPTION */}
            <div 
                onClick={() => handleSelectNiche(AgencyProfile.TRADITIONAL)}
                className="group relative bg-[#0f172a]/50 border border-white/5 hover:border-blue-500/50 rounded-[40px] p-8 cursor-pointer transition-all hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/0 to-blue-500/10 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 space-y-6">
                    <div className="w-24 h-24 bg-blue-900/30 rounded-full flex items-center justify-center text-5xl mx-auto group-hover:bg-blue-500 transition-colors">
                        🏙️
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-blue-100">Imobiliária Tradicional</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Focada em vendas e aluguéis urbanos: Casas, Apartamentos e Lojas.
                            Inclui gestão de condomínio, suítes, vagas e financiamento bancário.
                        </p>
                    </div>
                     <ul className="text-left text-xs text-slate-500 space-y-2 pl-4">
                        <li className="flex items-center gap-2">✅ Integração com Portais</li>
                        <li className="flex items-center gap-2">✅ Funil de Vendas Urbano</li>
                        <li className="flex items-center gap-2">✅ Templates modernos e clean</li>
                    </ul>
                </div>
            </div>
        </div>

        <p className="text-xs text-slate-600">
            Você poderá alterar isso posteriormente nas configurações do Super Admin
        </p>
      </div>
    </div>
  );
};
