export default function TemplateFazendasBrasilClone() {
  return (
    <div className="font-sans text-slate-700 bg-white min-h-screen sidebar-hidden header-hidden">
      
      {/* 1. Top Bar - Roxo Escuro */}
      <div className="bg-[#3730a3] text-white py-2 text-[10px] font-bold tracking-wide border-b border-white/10">
        <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24 flex justify-between items-center">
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

      {/* 2. Middle Bar - Branco (Logo & Contatos) */}
      <div className="bg-white py-6 shadow-sm relative z-20">
        <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#4338ca] rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/30">I</div>
                <div className="leading-none">
                    <h1 className="text-3xl font-serif font-bold text-[#333] tracking-tight">ImobiSaaS</h1>
                    <p className="text-[9px] tracking-[0.3em] text-[#4338ca] uppercase font-bold mt-1">Propriedades Rurais</p>
                </div>
            </div>

            {/* Contatos */}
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
                         <p className="font-bold text-sm">contato@fazendasbrasil.com</p>
                     </div>
                 </div>
            </div>
        </div>
      </div>

      {/* 3. Bottom Bar - Roxo (Navegação) */}
      <header className="bg-[#4338ca] text-white py-0 shadow-xl sticky top-0 z-50">
        <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24 flex justify-between items-center h-14">
             {/* Navegação */}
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

      {/* HERO SECTION */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0">
            <img 
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2000" 
                className="w-full h-full object-cover"
                alt="Fazenda ao amanhecer"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-full px-8 md:px-16 lg:px-24 pt-20 pb-16 gap-12">
            
            {/* Badge */}
            <div className="max-w-6xl">
                <span className="inline-block bg-slate-800/60 border border-slate-600/50 text-slate-200 px-5 py-2.5 rounded-full text-[10px] font-bold tracking-[0.25em] uppercase backdrop-blur-sm">
                    • TERRAS PRODUTIVAS & INVESTIMENTO RURAL
                </span>
            </div>

            {/* Title */}
            <div className="text-center max-w-6xl">
                <h1 className="font-black tracking-tight leading-none mb-6">
                    <span className="block text-6xl md:text-7xl lg:text-8xl italic font-serif text-white">TERRA</span>
                    <span className="block text-6xl md:text-7xl lg:text-8xl italic font-serif text-emerald-400">PRODUTIVA</span>
                </h1>
                <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto font-light italic leading-relaxed">
                    Fazendas, sítios e propriedades rurais de alto valor. Seu investimento no agronegócio começa aqui.
                </p>
            </div>

            {/* Search Box - FULL WIDTH */}
            <div className="w-full max-w-6xl bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                    
                    {/* Tipo */}
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2.5">Tipo</label>
                        <select className="w-full p-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4338ca] bg-white">
                            <option>Todos</option>
                            <option>Fazenda</option>
                            <option>Sítio</option>
                            <option>Chácara</option>
                        </select>
                    </div>

                    {/* Cidade */}
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2.5">Cidade</label>
                        <input 
                            type="text" 
                            placeholder="Ex: São Paulo"
                            className="w-full p-3.5 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                        />
                    </div>

                    {/* Área Mín (ha) */}
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2.5">Área Mín (ha)</label>
                        <input 
                            type="number" 
                            placeholder="0"
                            className="w-full p-3.5 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                        />
                    </div>

                    {/* Área Máx (ha) */}
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2.5">Área Máx (ha)</label>
                        <input 
                            type="number" 
                            placeholder="1000+"
                            className="w-full p-3.5 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                        />
                    </div>

                </div>

                {/* Botão Buscar */}
                <button className="w-full mt-6 bg-[#4338ca] hover:bg-[#3730a3] text-white font-bold py-3.5 px-8 rounded-lg text-sm uppercase tracking-wider transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    BUSCAR
                </button>
            </div>
            
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 bg-slate-50">
          <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24">
              
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                  <div className="text-center">
                      <h2 className="text-6xl font-serif font-bold text-slate-800 mb-2">+1.5k</h2>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">Transações Realizadas</p>
                  </div>
                  <div className="text-center">
                      <h2 className="text-6xl font-serif font-bold text-slate-800 mb-2">2Bi</h2>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">Volume Geral de Vendas</p>
                  </div>
                  <div className="text-center">
                      <h2 className="text-6xl font-serif font-bold text-slate-800 mb-2">15</h2>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">Anos de Excelência</p>
                  </div>
              </div>

              {/* Properties Title */}
              <div className="text-center mb-12">
                  <span className="bg-black text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-wider inline-block mb-4">
                      VENDA EXCLUSIVA DE FAZENDAS E SÍTIOS
                  </span>
                  <h3 className="text-sm uppercase tracking-[0.3em] text-[#4338ca] font-bold mb-2">OPORTUNIDADES DE OURO</h3>
                  <h2 className="text-5xl font-black text-[#4338ca] uppercase tracking-tight mb-4">PROPRIEDADES PREMIUM</h2>
                  <div className="w-32 h-1 bg-[#4338ca] mx-auto mb-6"></div>
                  <p className="text-slate-600 italic max-w-2xl mx-auto">
                      "Nossa curadoria foca em produtividade, localização estratégica e potencial de valorização exponencial."
                  </p>
              </div>

          </div>
      </section>

      {/* PROPERTY CARDS */}
      <section className="py-16 bg-white">
          <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24">
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {[
                       { title: "Fazenda em Santana do Itararé, PR. 298.6.65 Ha, ou 23.40 Alqueires.25 anos de experiência e excelência à...", price: "R$ 25.000.000,00", img: "1500382017468-9049fed747ef", badge1: "IMPORTADO", badge2: "FAZENDA" },
                       { title: "Fazenda 102 Hectares na Lapa, PR= 102 Hectares, = 7 Ilia de Plantio, Casa Sede em ótimo estado, = Curral...", price: "R$ 9.300.000,00", img: "1625246333031-4087e13218ce", badge1: "IMPORTADO", badge2: "FAZENDA" },
                       { title: "Chácara Morretes, Litoral do Paraná, com 6.110m² Chácara em São João da Graciosa - Morretes PR, com 6...", price: "R$ 420.000,00", img: "1470124182917-cc6e71b22ecc", badge1: "IMPORTADO", badge2: "FAZENDA" }
                   ].map((item, i) => (
                       <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all group border border-slate-100">
                           <div className="h-80 relative">
                               <img 
                                   src={`https://images.unsplash.com/photo-${item.img}?w=800&q=80`}
                                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                   alt="Property"
                               />
                               
                               {/* Watermark Logo */}
                               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                   <div className="text-center opacity-60">
                                       <div className="text-6xl font-black text-[#4338ca] drop-shadow-lg" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.3)'}}>
                                           FAZENDAS
                                       </div>
                                       <div className="text-5xl font-black text-yellow-400 drop-shadow-lg -mt-2" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.3)'}}>
                                           BRASIL
                                       </div>
                                   </div>
                               </div>

                               {/* Badges */}
                               <div className="absolute top-4 left-4 flex gap-2">
                                   <span className="bg-white text-black px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shadow-md">
                                       {item.badge1}
                                   </span>
                               </div>
                               <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shadow-md">
                                   {item.badge2}
                               </div>

                               {/* Gradient Overlay */}
                               <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>
                               
                               <div className="absolute bottom-4 left-6 right-6 text-white">
                                   <p className="text-sm font-medium line-clamp-3 mb-2">{item.title}</p>
                                   <div className="flex items-center gap-1 text-xs opacity-90">
                                       📍 <span>ha</span>
                                   </div>
                               </div>
                           </div>
                           
                           {/* Footer */}
                           <div className="p-6 flex justify-between items-center border-t border-slate-100">
                               <div>
                                   <p className="text-2xl font-black text-[#4338ca]">{item.price}</p>
                               </div>
                               <button className="w-10 h-10 rounded-full bg-slate-100 hover:bg-[#4338ca] hover:text-white flex items-center justify-center transition-all shadow-sm text-xl">
                                   →
                               </button>
                           </div>
                       </div>
                   ))}
               </div>
               
          </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 bg-white">
          <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24">
              
              <div className="text-center mb-16">
                  <h2 className="text-5xl font-black text-[#4338ca] uppercase tracking-tight mb-4">NOSSOS SERVIÇOS</h2>
                  <p className="text-xl text-slate-700 font-semibold">Especialistas em Propriedades Rurais</p>
                  <p className="text-slate-600 mt-2 max-w-3xl mx-auto">
                      Conectamos investidores a fazendas e sítios de alto potencial produtivo. Experiência comprovada no mercado de terras rurais do Brasil.
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* COMPRA */}
                  <div className="group">
                      <div className="rounded-2xl overflow-hidden h-64 relative shadow-lg mb-6">
                          <img src="https://images.unsplash.com/photo-1625246333031-4087e13218ce?q=80&w=800" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Compra" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                          <div className="absolute bottom-6 left-6">
                              <div className="w-14 h-14 rounded-full bg-[#4338ca] flex items-center justify-center text-white mb-3 shadow-lg text-2xl border-2 border-white">
                                  🔍
                              </div>
                              <h3 className="text-2xl font-black text-white uppercase tracking-tight">COMPRA</h3>
                          </div>
                      </div>
                      <h4 className="text-lg font-bold text-slate-800 mb-4">Aquisição de Fazendas e Sítios</h4>
                      <ul className="space-y-3">
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Análise técnica de solo e recursos hídricos
                          </li>
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Avaliação de potencial produtivo e rentabilidade
                          </li>
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Due diligence completa e segurança jurídica
                          </li>
                      </ul>
                  </div>

                  {/* VENDA */}
                  <div className="group">
                      <div className="rounded-2xl overflow-hidden h-64 relative shadow-lg mb-6">
                          <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Venda" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                          <div className="absolute bottom-6 left-6">
                              <div className="w-14 h-14 rounded-full bg-[#4338ca] flex items-center justify-center text-white mb-3 shadow-lg text-2xl border-2 border-white">
                                  🔄
                              </div>
                              <h3 className="text-2xl font-black text-white uppercase tracking-tight">VENDA</h3>
                          </div>
                      </div>
                      <h4 className="text-lg font-bold text-slate-800 mb-4">Comercialização Estratégica</h4>
                      <ul className="space-y-3">
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Marketing direcionado a investidores qualificados
                          </li>
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Precificação baseada em análise de mercado
                          </li>
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Negociação profissional e confidencial
                          </li>
                      </ul>
                  </div>

                  {/* CONSULTORIA */}
                  <div className="group">
                      <div className="rounded-2xl overflow-hidden h-64 relative shadow-lg mb-6">
                          <img src="https://images.unsplash.com/photo-1515516089375-964203ae3085?q=80&w=800" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Consultoria" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                          <div className="absolute bottom-6 left-6">
                              <div className="w-14 h-14 rounded-full bg-[#4338ca] flex items-center justify-center text-white mb-3 shadow-lg text-2xl border-2 border-white">
                                  📋
                              </div>
                              <h3 className="text-2xl font-black text-white uppercase tracking-tight">CONSULTORIA</h3>
                          </div>
                      </div>
                      <h4 className="text-lg font-bold text-slate-800 mb-4">Assessoria Especializada</h4>
                      <ul className="space-y-3">
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Regularização fundiária e licenciamento ambiental
                          </li>
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Planejamento de uso e viabilidade econômica
                          </li>
                          <li className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-[#4338ca] text-lg">✓</span> Suporte em financiamento e crédito rural
                          </li>
                      </ul>
                  </div>

              </div>
          </div>
      </section>

      {/* ABOUT / SPECIALIST SECTION */}
      <section className="py-20 bg-slate-50">
          <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  
                  {/* Left: Image */}
                  <div className="relative">
                      <div className="relative overflow-hidden shadow-2xl">
                          <img 
                              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800" 
                              className="w-full h-[700px] object-cover"
                              alt="Especialista"
                          />
                          
                          {/* Badge Flutuante */}
                          <div className="absolute top-8 right-8 bg-white rounded-2xl p-6 shadow-xl">
                              <div className="text-5xl font-black text-[#4338ca]">500+</div>
                              <div className="text-xs font-bold text-slate-600 uppercase tracking-wide">Propriedades<br/>Vendidas</div>
                          </div>

                          {/* Badge Inferior */}
                          <div className="absolute bottom-8 left-8 bg-[#1e1b4b] rounded-2xl p-5 shadow-xl flex items-center gap-4">
                              <div className="bg-[#4338ca] rounded-full p-3">
                                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                      <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                                  </svg>
                              </div>
                              <div>
                                  <div className="text-[10px] font-bold text-white/60 uppercase tracking-wider">Especialista Certificado</div>
                                  <div className="text-sm font-black text-white">CRECI Ativo • 20+ Anos</div>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Right: Content */}
                  <div>
                      <span className="text-xs uppercase tracking-[0.3em] text-[#4338ca] font-black mb-4 block">ESPECIALISTA</span>
                      <h2 className="text-5xl font-black text-slate-900 uppercase tracking-tight mb-6 leading-tight">
                          MAIS DE 20 ANOS NO MERCADO RURAL
                      </h2>
                      <p className="text-slate-600 mb-8 leading-relaxed">
                          Conectamos investidores e produtores rurais às melhores oportunidades em fazendas e sítios produtivos. 
                          Nossa experiência no agronegócio brasileiro garante segurança e rentabilidade em cada transação.
                      </p>

                      {/* 3 Items */}
                      <div className="space-y-6 mb-8">
                          <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-full bg-[#4338ca] flex items-center justify-center text-white text-xl shrink-0">
                                  🔵
                              </div>
                              <div>
                                  <h4 className="font-bold text-slate-900 mb-1">Análise Técnica Completa</h4>
                                  <p className="text-sm text-slate-600">Avaliação de solo, recursos hídricos e potencial produtivo</p>
                              </div>
                          </div>
                          <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-full bg-[#4338ca] flex items-center justify-center text-white text-xl shrink-0">
                                  🔵
                              </div>
                              <div>
                                  <h4 className="font-bold text-slate-900 mb-1">Regularização Completa</h4>
                                  <p className="text-sm text-slate-600">Documentação fundiária e licenciamento ambiental</p>
                              </div>
                          </div>
                          <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-full bg-[#4338ca] flex items-center justify-center text-white text-xl shrink-0">
                                  🔵
                              </div>
                              <div>
                                  <h4 className="font-bold text-slate-900 mb-1">Suporte Financeiro</h4>
                                  <p className="text-sm text-slate-600">Assessoria em crédito rural e financiamento</p>
                              </div>
                          </div>
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4">
                          <button className="bg-[#4338ca] hover:bg-[#3730a3] text-white font-bold py-4 px-8 rounded-xl uppercase tracking-wider transition-all shadow-lg flex items-center gap-2">
                              💬 Falar com Especialista
                          </button>
                          <button className="bg-white border-2 border-[#4338ca] text-[#4338ca] hover:bg-[#4338ca] hover:text-white font-bold py-4 px-8 rounded-xl uppercase tracking-wider transition-all">
                              Ver Propriedades
                          </button>
                      </div>
                  </div>

              </div>
          </div>
      </section>

      {/* CONTACT SECTION - "FALE CONOSCO" */}
      <section className="py-20 bg-[#1a1a1a]">
          <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  
                  {/* Left: Info */}
                  <div>
                      <span className="bg-green-600 text-white px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider inline-block mb-6">
                          FALE CONOSCO
                      </span>
                      
                      <h2 className="text-6xl font-black text-white mb-2 italic leading-tight">
                          VAMOS
                      </h2>
                      <h2 className="text-6xl font-black mb-8 leading-tight">
                          <span className="text-white italic">CONVERSAR</span>
                          <span className="text-green-500">?</span>
                      </h2>

                      <p className="text-gray-300 mb-12 leading-relaxed">
                          Nossa equipe de especialistas está pronta para ajudá-la a encontrar a propriedade rural perfeita. 
                          Entre em contato e descubra as melhores oportunidades do mercado.
                      </p>

                      {/* Contact Info */}
                      <div className="space-y-6">
                          <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white text-xl">
                                  💬
                              </div>
                              <div>
                                  <div className="text-xs uppercase font-black text-gray-400 tracking-wide">WHATSAPP</div>
                                  <div className="text-lg font-bold text-white">(11) 99999-9999</div>
                              </div>
                          </div>
                          <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white text-xl">
                                  ✉️
                              </div>
                              <div>
                                  <div className="text-xs uppercase font-black text-gray-400 tracking-wide">EMAIL</div>
                                  <div className="text-lg font-bold text-white">contato@imobiliaria.com</div>
                              </div>
                          </div>
                          <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white text-xl">
                                  📞
                              </div>
                              <div>
                                  <div className="text-xs uppercase font-black text-gray-400 tracking-wide">TELEFONE</div>
                                  <div className="text-lg font-bold text-white">(11) 99999-9999</div>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Right: Form */}
                  <div className="bg-[#2a2a2a] rounded-3xl p-8 shadow-2xl">
                      <div className="mb-6">
                          <label className="text-xs uppercase font-black text-gray-400 tracking-wide mb-2 block">NOME COMPLETO</label>
                          <input type="text" placeholder="Seu nome" className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                      <div className="mb-6">
                          <label className="text-xs uppercase font-black text-gray-400 tracking-wide mb-2 block">EMAIL</label>
                          <input type="email" placeholder="seu@email.com" className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                      <div className="mb-6">
                          <label className="text-xs uppercase font-black text-gray-400 tracking-wide mb-2 block">TELEFONE / WHATSAPP</label>
                          <input type="tel" placeholder="(00) 00000-0000" className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                      <div className="mb-6">
                          <label className="text-xs uppercase font-black text-gray-400 tracking-wide mb-2 block">MENSAGEM</label>
                          <textarea rows={4} placeholder="Como podemos ajudá-lo?" className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-green-500 resize-none"></textarea>
                      </div>
                      <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-xl uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2">
                          ✉️ ENVIAR MENSAGEM
                      </button>
                  </div>

              </div>
          </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1a1a1a] text-white py-16">
          <div className="max-w-full mx-auto px-8 md:px-16 lg:px-24">
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                  
                  {/* Coluna 1: Logo/Sobre */}
                  <div>
                      <h3 className="text-2xl font-black mb-4">CONVERSAR.</h3>
                      <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                          Conectamos investidores e produtores rurais às melhores oportunidades em fazendas e sítios produtivos. 
                          Experiência comprovada no agronegócio brasileiro.
                      </p>
                      <div className="flex gap-3">
                          <a href="#" className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center hover:bg-white hover:text-black transition-all">
                              📷
                          </a>
                          <a href="#" className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center hover:bg-white hover:text-black transition-all">
                              ▶
                          </a>
                          <a href="#" className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center hover:bg-white hover:text-black transition-all">
                              ✉️
                          </a>
                      </div>
                  </div>

                  {/* Coluna 2: Navegação */}
                  <div>
                      <h4 className="text-sm font-black uppercase tracking-wider mb-6">NAVEGAÇÃO</h4>
                      <ul className="space-y-3">
                          <li><a href="#" className="text-gray-400 hover:text-white transition-colors">PROPRIEDADES</a></li>
                          <li><a href="#" className="text-gray-400 hover:text-white transition-colors">SERVIÇOS</a></li>
                          <li><a href="#" className="text-gray-400 hover:text-white transition-colors">SOBRE</a></li>
                          <li><a href="#" className="text-gray-400 hover:text-white transition-colors">CONTATO</a></li>
                      </ul>
                  </div>

                  {/* Coluna 3: Contato */}
                  <div>
                      <h4 className="text-sm font-black uppercase tracking-wider mb-6">CONTATO</h4>
                      <ul className="space-y-3 text-sm">
                          <li>
                              <div className="text-xs uppercase font-black text-gray-500">WHATSAPP</div>
                              <div className="text-white font-bold">(11) 99999-9999</div>
                          </li>
                          <li>
                              <div className="text-xs uppercase font-black text-gray-500">EMAIL</div>
                              <div className="text-white font-bold">contato@imobiliaria.com</div>
                          </li>
                          <li>
                              <div className="text-xs uppercase font-black text-gray-500">CRECI 42222 PR</div>
                          </li>
                      </ul>
                  </div>

                  {/* Coluna 4: Newsletter */}
                  <div>
                      <h4 className="text-sm font-black uppercase tracking-wider mb-6">EXCLUSIVE UPDATES</h4>
                      <p className="text-sm text-gray-400 mb-4">
                          Receba nossa curadoria mensal de <span className="text-yellow-400">oportunidades</span> off-market.
                      </p>
                      <div className="flex flex-col gap-3">
                          <input 
                              type="email" 
                              placeholder="E-mail corporativo" 
                              className="bg-[#2a2a2a] border border-gray-700 rounded-lg p-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#4338ca]"
                          />
                          <button className="bg-white text-black font-bold py-3 px-6 rounded-lg uppercase tracking-wider transition-all hover:bg-gray-200 text-sm">
                              ASSINAR
                          </button>
                      </div>
                  </div>

              </div>

              {/* Bottom Bar */}
              <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                  <div>
                      © 2024 CONVERSAR - PROPRIEDADES RURAIS
                  </div>
                  <div className="flex gap-6">
                      <a href="#" className="hover:text-white transition-colors">ADMIN ACCESS</a>
                      <span>|</span>
                      <span>CRECI 42222 PR</span>
                  </div>
              </div>

          </div>
      </footer>

      {/* Floating Chat Button */}
      <div className="fixed bottom-8 right-8 z-50">
          <button className="w-16 h-16 bg-green-500 rounded-full shadow-2xl flex items-center justify-center text-white text-3xl hover:bg-green-600 transition-colors">
            💬
          </button>
      </div>

    </div>
  );
}
