import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ImobzyLanding: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="font-sans antialiased bg-slate-50 min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">I</div>
                <span className="text-xl font-bold text-slate-900 tracking-tight">Imobzy</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                <a href="#features" className="hover:text-blue-600 transition-colors">Funcionalidades</a>
                <a href="#rural" className="hover:text-emerald-600 transition-colors">Agro</a>
                <a href="#urban" className="hover:text-blue-600 transition-colors">Urbano</a>
                <a href="#pricing" className="hover:text-blue-600 transition-colors">Preços</a>
            </div>
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => navigate('/login')}
                    className="text-sm font-bold text-slate-600 hover:text-slate-900"
                >
                    Entrar
                </button>
                <button 
                    onClick={() => navigate('/onboarding')}
                    className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-700 transition-all hover:scale-105 shadow-lg shadow-slate-200"
                >
                    Começar Grátis
                </button>
            </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none" />
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-100/50 rounded-full blur-[120px] -ml-40 -mb-40 pointer-events-none" />

         <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block border border-blue-100">
                🚀 O CRM Mais Completo do Brasil
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tight">
                Gestão Imobiliária <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">100% Adaptável</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                Um sistema único que se transforma para atender sua necessidade. 
                Venda fazendas com ferramentas <strong>Agro</strong> ou apartamentos com nosso módulo <strong>Urbano</strong>.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                 <button 
                    onClick={() => navigate('/onboarding')}
                    className="w-full md:w-auto bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30"
                >
                    Criar Minha Conta Grátis
                </button>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>✅ Sem cartão de crédito</span>
                    <span>✅ Setup em 30s</span>
                </div>
            </div>
         </div>
         
         <div className="mt-20 max-w-5xl mx-auto rounded-2xl shadow-2xl shadow-slate-200 border border-slate-200 overflow-hidden bg-white">
            <img src="https://placehold.co/1200x600/f8fafc/cbd5e1?text=Dashboard+Imobzy+Preview" alt="Dashboard Preview" className="w-full opacity-90" />
         </div>
      </section>

      {/* Segment Choice */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-black text-slate-900 mb-4">Escolha seu Poder</h2>
                <p className="text-slate-500">O Imobzy molda sua interface inteira baseado no seu nicho.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Rural Card */}
                <div className="bg-emerald-50 rounded-[40px] p-10 border border-emerald-100 hover:scale-[1.02] transition-transform">
                    <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 shadow-lg shadow-emerald-500/30">
                        🚜
                    </div>
                    <h3 className="text-2xl font-bold text-emerald-900 mb-4">Especialista Rural & Agro</h3>
                    <ul className="space-y-4 mb-8">
                        {['Campo para Hectares/Alqueires', 'Integração Google Earth', 'Dashboard de Safras', 'Análise de Solo no CRM'].map(item => (
                            <li key={item} className="flex items-center gap-3 text-emerald-800 font-medium">
                                <span className="w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-xs">✓</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <button className="text-emerald-700 font-bold hover:gap-2 transition-all flex items-center gap-1">Saiba mais →</button>
                </div>

                {/* Urban Card */}
                <div className="bg-blue-50 rounded-[40px] p-10 border border-blue-100 hover:scale-[1.02] transition-transform">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl text-white mb-8 shadow-lg shadow-blue-500/30">
                        🏙️
                    </div>
                    <h3 className="text-2xl font-bold text-blue-900 mb-4">Alta Performance Urbana</h3>
                    <ul className="space-y-4 mb-8">
                        {['Integração Portais (ZAP/VivaReal)', 'Gestão de Alugueis', 'Funil de Vendas Ágil', 'Site Builder Moderno'].map(item => (
                            <li key={item} className="flex items-center gap-3 text-blue-800 font-medium">
                                <span className="w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs">✓</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <button className="text-blue-700 font-bold hover:gap-2 transition-all flex items-center gap-1">Saiba mais →</button>
                </div>
            </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
             <div className="text-center mb-16">
                <h2 className="text-3xl font-black text-slate-900 mb-4">Planos Simples e Justos</h2>
                <div className="flex items-center justify-center gap-4 text-sm font-bold">
                    <span className="text-slate-400">Mensal</span>
                    <div className="w-12 h-6 bg-slate-200 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full shadow-sm translate-x-6"></div>
                    </div>
                    <span className="text-blue-600">Anual (-20%)</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Starter */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold text-slate-800">Starter</h3>
                    <p className="text-sm text-slate-400 mt-2">Para corretores autônomos</p>
                    <div className="my-6">
                        <span className="text-4xl font-black text-slate-900">R$ 99</span>
                        <span className="text-sm text-slate-400">/mês</span>
                    </div>
                    <button className="w-full py-3 rounded-xl border-2 border-slate-100 font-bold text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-colors">
                        Começar Agora
                    </button>
                    <ul className="space-y-3 mt-8 text-sm text-slate-500">
                        <li className="flex gap-2"><span>✅</span> 1 Usuário</li>
                        <li className="flex gap-2"><span>✅</span> 50 Imóveis</li>
                        <li className="flex gap-2"><span>✅</span> Site Básico</li>
                    </ul>
                </div>

                {/* Pro */}
                <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden transform md:-translate-y-4">
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-blue-600 to-transparent w-full h-2"></div>
                    <div className="absolute top-4 right-4 bg-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase">Mais Vendido</div>
                    
                    <h3 className="text-xl font-bold">Pro</h3>
                    <p className="text-sm text-slate-400 mt-2">Para imobiliárias em crescimento</p>
                    <div className="my-6">
                        <span className="text-4xl font-black">R$ 299</span>
                        <span className="text-sm text-slate-400">/mês</span>
                    </div>
                    <button className="w-full py-3 rounded-xl bg-blue-600 font-bold text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/50">
                        Testar Grátis
                    </button>
                    <ul className="space-y-3 mt-8 text-slate-300 text-sm">
                        <li className="flex gap-2"><span>✅</span> 5 Usuários</li>
                        <li className="flex gap-2"><span>✅</span> Imóveis Ilimitados</li>
                        <li className="flex gap-2"><span>✅</span> Site Personalizado</li>
                        <li className="flex gap-2"><span>✅</span> Integração WhatsApp (Evolution)</li>
                        <li className="flex gap-2"><span>✅</span> Gestão de Leads AI</li>
                    </ul>
                </div>

                {/* Enterprise */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold text-slate-800">Enterprise</h3>
                    <p className="text-sm text-slate-400 mt-2">Para grandes operações</p>
                    <div className="my-6">
                        <span className="text-4xl font-black text-slate-900">R$ 899</span>
                        <span className="text-sm text-slate-400">/mês</span>
                    </div>
                    <button className="w-full py-3 rounded-xl border-2 border-slate-100 font-bold text-slate-600 hover:border-slate-800 hover:text-slate-800 transition-colors">
                        Falar com Consultor
                    </button>
                    <ul className="space-y-3 mt-8 text-sm text-slate-500">
                        <li className="flex gap-2"><span>✅</span> Usuários Ilimitados</li>
                        <li className="flex gap-2"><span>✅</span> API Dedicada</li>
                        <li className="flex gap-2"><span>✅</span> Domínio Personalizado Grátis</li>
                        <li className="flex gap-2"><span>✅</span> Gerente de Conta</li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 text-center text-sm">
        <p>&copy; 2024 Imobzy Tecnologia. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};
