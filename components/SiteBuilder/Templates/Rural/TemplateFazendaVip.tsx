import React from 'react';

export const TemplateFazendaVip: React.FC = () => {
  return (
    <div className="font-sans text-slate-700 bg-white min-h-screen sidebar-hidden header-hidden">
      
      {/* 1. Top Bar - Indigo/Purple */}
      <div className="bg-[#3730a3] text-white py-2 text-[10px] font-bold tracking-wide border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 flex justify-between items-center">
            <div className="flex gap-6">
                <span>CRECI/PR 4.222J</span>
                <span className="hidden md:inline">Cadastre sua Propriedade Rural</span>
            </div>
            <div className="flex gap-4 items-center">
                <div className="hidden md:flex items-center gap-2 bg-black/20 px-2 py-1 rounded">
                    <span>TRADUZIR SITE:</span>
                    <select className="bg-transparent outline-none cursor-pointer">
                        <option className="text-black">Selecione o Idioma</option>
                        <option className="text-black">English</option>
                        <option className="text-black">Español</option>
                    </select>
                </div>
                <button className="bg-white/20 hover:bg-white/30 transition-colors px-4 py-1 rounded flex items-center gap-2">
                    👤 Acessar Sistema
                </button>
            </div>
        </div>
      </div>

      {/* 2. Middle Bar - White (Logo & Contacts) */}
      <div className="bg-white py-6 shadow-sm relative z-20">
        <div className="max-w-[1240px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#4338ca] rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/30">I</div>
                <div className="leading-none">
                    <h1 className="text-3xl font-serif font-bold text-[#333] tracking-tight">ImobiSaaS</h1>
                    <p className="text-[9px] tracking-[0.3em] text-[#4338ca] uppercase font-bold mt-1">Propriedades Rurais</p>
                </div>
            </div>

            {/* Contacts Information */}
            <div className="hidden md:flex gap-8 text-slate-600">
                 <div className="flex items-center gap-3">
                     <div className="text-[#3730a3] text-2xl">💬</div>
                     <div>
                         <p className="text-[10px] font-black uppercase text-[#3730a3]">WhatsApp</p>
                         <p className="font-bold text-sm">(44) 99843-3030</p>
                     </div>
                 </div>
                 <div className="flex items-center gap-3 border-l border-gray-100 pl-8">
                     <div className="text-[#3730a3] text-2xl">📞</div>
                     <div>
                         <p className="text-[10px] font-black uppercase text-[#3730a3]">Telefone</p>
                         <p className="font-bold text-sm">(44) 3030-9984</p>
                     </div>
                 </div>
                 <div className="flex items-center gap-3 border-l border-gray-100 pl-8">
                     <div className="text-[#3730a3] text-2xl">✉️</div>
                     <div>
                         <p className="text-[10px] font-black uppercase text-[#3730a3]">Email</p>
                         <p className="font-bold text-sm">contato@imobisaas.com.br</p>
                     </div>
                 </div>
            </div>
        </div>
      </div>

      {/* 3. Bottom Bar - Indigo/Purple (Navigation) */}
      <header className="bg-[#4338ca] text-white py-0 shadow-xl sticky top-0 z-50">
        <div className="max-w-[1240px] mx-auto px-4 flex justify-between items-center h-14">
             {/* Navigation */}
             <nav className="flex gap-1 h-full">
                 <a href="#" className="h-full flex items-center px-4 md:px-6 font-bold text-xs uppercase hover:bg-white/10 transition-colors bg-black/10">Início</a>
                 <div className="group relative h-full flex items-center">
                     <a href="#" className="h-full flex items-center px-4 md:px-6 font-bold text-xs uppercase hover:bg-white/10 transition-colors gap-1">
                        Sobre Nós <span className="text-[8px]">▼</span>
                     </a>
                 </div>
                 <a href="#" className="h-full flex items-center px-4 md:px-6 font-bold text-xs uppercase hover:bg-white/10 transition-colors">Fazendas</a>
                 <a href="#" className="h-full flex items-center px-4 md:px-6 font-bold text-xs uppercase hover:bg-white/10 transition-colors">Sítios</a>
                 <a href="#" className="h-full flex items-center px-4 md:px-6 font-bold text-xs uppercase hover:bg-white/10 transition-colors">Terras Produtivas</a>
                 <a href="#" className="h-full flex items-center px-4 md:px-6 font-bold text-xs uppercase hover:bg-white/10 transition-colors">Blog</a>
                 <a href="#" className="h-full flex items-center px-4 md:px-6 font-bold text-xs uppercase hover:bg-white/10 transition-colors">Contato</a>
             </nav>

             {/* Social Icons */}
             <div className="flex gap-2">
                 <a href="#" className="w-8 h-8 rounded-full bg-white text-[#4338ca] hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center font-bold text-sm shadow-sm">▶</a>
                 <a href="#" className="w-8 h-8 rounded-full bg-white text-[#4338ca] hover:bg-pink-600 hover:text-white transition-all flex items-center justify-center font-bold text-sm shadow-sm">📷</a>
                 <a href="#" className="w-8 h-8 rounded-full bg-white text-[#4338ca] hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center font-bold text-sm shadow-sm">f</a>
             </div>
        </div>
      </header>

      {/* Hero Section - Dark Gradient + Typography */}
      <section className="relative min-h-[700px] flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background - AGRO Image */}
        <div className="absolute inset-0 bg-[#0f172a]">
             <img 
                src="https://images.unsplash.com/photo-1625246333031-4087e13218ce?q=80&w=2832&auto=format&fit=crop"
                className="w-full h-full object-cover opacity-50 mix-blend-overlay"
                alt="Agro Background"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-[#4338ca]/30 via-[#4338ca]/10 to-black/20"></div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[1400px] px-4 pt-32 pb-12 gap-16 h-full">
            
            {/* Text Block */}
            <div className="max-w-5xl animate-fade-in-up mt-10">
                <span className="bg-green-600/90 backdrop-blur border border-green-400/30 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-8 inline-block shadow-lg">
                    O Maior Portal do Agronegócio
                </span>
                <h1 className="text-7xl md:text-9xl font-serif font-bold text-white leading-none italic drop-shadow-2xl">
                    TERRA <br/>
                    <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 font-sans tracking-tight">
                        PRODUTIVA
                    </span>
                </h1>
                <p className="text-gray-200 text-lg md:text-2xl font-light italic mt-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
                    Especialistas em áreas para soja, pecuária e terras de alto rendimento.
                </p>
            </div>

            {/* Search Bar Block - Wider & More Open */}
            <div className="w-full bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-10 flex flex-col md:flex-row gap-6 items-end mt-4 border border-white/20">
                 <div className="flex-1 w-full text-left">
                     <label className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3 block flex items-center gap-2">
                        <span>🚜</span> Tipo de Imóvel
                     </label>
                     <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 font-bold outline-none focus:ring-2 focus:ring-green-500 appearance-none text-base">
                         <option>Fazenda de Soja</option>
                         <option>Fazenda de Pecuária</option>
                         <option>Sítio de Lazer</option>
                         <option>Haras</option>
                         <option>Área Industrial</option>
                     </select>
                 </div>
                 <div className="flex-[1.5] w-full text-left">
                     <label className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3 block flex items-center gap-2">
                        <span>📍</span> Localização
                     </label>
                     <input type="text" placeholder="Ex: Sorriso - MT" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 font-bold outline-none focus:ring-2 focus:ring-green-500 text-base" />
                 </div>
                 <div className="flex-1 w-full text-left">
                     <label className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3 block flex items-center gap-2">
                        <span>📏</span> Hectares Mín
                     </label>
                     <input type="number" placeholder="Ex: 500 ha" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 font-bold outline-none focus:ring-2 focus:ring-green-500 text-base" />
                 </div>
                 <div className="flex-1 w-full text-left">
                     <label className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3 block flex items-center gap-2">
                        <span>💰</span> Valor Até
                     </label>
                     <input type="number" placeholder="R$ (Milhões)" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 font-bold outline-none focus:ring-2 focus:ring-green-500 text-base" />
                 </div>
                 <button className="w-full md:w-auto bg-[#4338ca] hover:bg-[#3730a3] text-white font-bold py-4 px-10 rounded-xl uppercase tracking-wider transition-all shadow-xl shadow-indigo-500/30 flex items-center justify-center gap-2 shrink-0 text-base hover:scale-105 active:scale-95">
                     <span className="text-xl">🔍</span> Buscar
                 </button>
            </div>
            
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
          <div className="max-w-[1240px] mx-auto px-4">
              <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-black text-[#4338ca] uppercase tracking-tighter mb-4">Soluções Rurais</h2>
                  <p className="text-xl font-serif text-slate-600">Consultoria completa para o Agronegócio</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                      { title: "COMPRA DE TERRAS", icon: "🌾", img: "1625246333031-4087e13218ce", desc: "Mapeamento de solo, análise pluviométrica e logística de escoamento." },
                      { title: "VENDA DE FAZENDAS", icon: "🤝", img: "1444858291040-58f756a3bdd6", desc: "Valuation técnico, drone marketing e carteira de investidores internacionais." },
                      { title: "ARRENDAMENTO", icon: "📝", img: "1464226184884-fa280b87c399", desc: "Contratos jurídicos blindados para arrendamento de lavoura e pecuária." }
                  ].map((service, idx) => (
                      <div key={idx} className="group cursor-pointer hover:-translate-y-2 transition-transform duration-300">
                          <div className="rounded-2xl overflow-hidden h-64 relative shadow-lg mb-6">
                              <img src={`https://images.unsplash.com/photo-${service.img}?q=80&w=800`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                              <div className="absolute bottom-6 left-6">
                                  <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white mb-3 shadow-lg text-2xl border-2 border-white">
                                      {service.icon}
                                  </div>
                                  <h3 className="text-xl font-black text-white uppercase tracking-tight">{service.title}</h3>
                              </div>
                          </div>
                          <ul className="space-y-3 px-2">
                              {service.desc.split(', ').map((item, i) => (
                                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                                      <span className="text-green-600 text-lg">✓</span> {item}
                                  </li>
                              ))}
                          </ul>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Featured Properties (Updated Metrics) */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
          <div className="absolute right-0 top-40 hidden md:block opacity-5">
              <span className="block transform rotate-90 origin-right text-[120px] font-black text-slate-900 leading-none">
                  AGRO
              </span>
          </div>

          <div className="max-w-[1400px] mx-auto px-6">
               <div className="flex justify-between items-end mb-12 border-b border-slate-200 pb-4">
                    <div>
                        <h2 className="text-3xl font-black text-[#4338ca] uppercase tracking-tighter">Oportunidades Premium</h2>
                        <p className="text-slate-500 font-bold mt-1">Fazendas produtivas selecionadas a dedo</p>
                    </div>
                    <a href="#" className="hidden md:block text-green-600 font-bold hover:underline">Ver todo o estoque →</a>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {[
                       { area: "2.500 Hectares", type: "Dupla Aptidão", price: "R$ 45.000.000", loc: "Sorriso - MT", img: "1500382017468-9049fed747ef", desc: "Plana, argila acima de 35%, logística premium." },
                       { area: "150 Alqueires", type: "Pecuária Leiteira", price: "R$ 12.000.000", loc: "Uberaba - MG", img: "1515516089375-964203ae3085", desc: "Pasto formado, curralama completa, rica em água." },
                       { area: "800 Hectares", type: "Lavoura de Soja", price: "R$ 28.500.000", loc: "Rio Verde - GO", img: "1625246333031-4087e13218ce", desc: "Safra e safrinha consolidadas, sede de luxo." },
                       { area: "4.000 Hectares", type: "Pecuária Extensiva", price: "R$ 60.000.000", loc: "Pantanal - MS", img: "1470124182917-cc6e71b22ecc", desc: "Alta capacidade de suporte, acesso o ano todo." },
                       { area: "45 Alqueires", type: "Haras / Lazer", price: "R$ 8.900.000", loc: "Itu - SP", img: "1444858291040-58f756a3bdd6", desc: "Baias importadas, pista coberta, casa sede colonial." },
                       { area: "1.200 Hectares", type: "Reflorestamento", price: "R$ 15.000.000", loc: "Três Lagoas - MS", img: "1464226184884-fa280b87c399", desc: "Eucalipto pronto para corte, próximo à celulose." }
                   ].map((item, i) => (
                       <div key={i} className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all group border border-slate-100">
                           <div className="h-80 relative">
                               <img 
                                   src={`https://images.unsplash.com/photo-${item.img}?w=800&q=80`}
                                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                               />
                               {/* Badges */}
                               <div className="absolute top-4 left-4 flex gap-2">
                                   <span className="bg-green-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md">
                                       {item.type}
                                   </span>
                               </div>
                               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-slate-800 shadow-md flex items-center gap-1">
                                   <span>📐</span> {item.area}
                               </div>

                               {/* Gradient Overlay */}
                               <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>
                               
                               <div className="absolute bottom-4 left-6 right-6 text-white">
                                   <div className="flex items-center gap-1 text-xs opacity-90 mb-1 font-bold uppercase tracking-wide">
                                       📍 {item.loc}
                                   </div>
                               </div>
                           </div>
                           
                           {/* Content Info */}
                           <div className="p-6">
                               <h3 className="text-slate-800 font-bold text-lg mb-2 leading-tight group-hover:text-green-700 transition-colors">
                                   Fazenda {item.type} com {item.area}
                               </h3>
                               <p className="text-sm text-slate-500 mb-4 line-clamp-2">{item.desc}</p>
                               
                               <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                   <div>
                                       <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Investimento</p>
                                       <p className="text-2xl font-black text-[#4338ca]">{item.price}</p>
                                   </div>
                                   <button className="w-12 h-12 rounded-full bg-slate-100 hover:bg-green-600 hover:text-white flex items-center justify-center transition-all shadow-sm">
                                       ➜
                                   </button>
                               </div>
                           </div>
                       </div>
                   ))}
               </div>
               
               <div className="mt-12 text-center">
                   <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-10 rounded-full shadow-lg shadow-green-500/30 uppercase tracking-widest transition-transform hover:-translate-y-1">
                       Ver Todas as Ofertas
                   </button>
               </div>
          </div>
      </section>

      {/* Floating Chat Button */}
      <div className="fixed bottom-8 right-8 z-50">
          <button className="w-16 h-16 bg-green-500 rounded-full shadow-2xl flex items-center justify-center text-white text-3xl hover:bg-green-600 transition-colors">
            💬
          </button>
      </div>

    </div>
  );
};
