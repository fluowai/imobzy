import React from 'react';

export const TemplateElegance: React.FC = () => {
  return (
    <div className="font-sans text-slate-800 bg-[#f8f9fc] min-h-screen selection:bg-indigo-500 selection:text-white overflow-x-hidden">

      {/* Vertical Decorative Text (Right Side) */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 h-screen w-12 hidden xl:flex items-center justify-center z-10 opacity-10">
          <span className="rotate-90 text-[10px] font-black tracking-[1.5em] uppercase whitespace-nowrap">
              Luxury Urban Living 2024
          </span>
      </div>
      
      {/* Header Minimalist */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-indigo-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-serif font-bold">U</div>
                  <span className="text-xl font-bold tracking-tight">Urban<span className="text-indigo-600">Estate</span></span>
              </div>
              
              <nav className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <a href="#" className="text-indigo-600">Home</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Curadoria</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Investimento</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Contato</a>
              </nav>

              <button className="bg-slate-900 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wide hover:bg-indigo-600 transition-colors">
                  Área do Cliente
              </button>
          </div>
      </header>
      
      {/* Hero / Stats Section (From Screenshot 2) */}
      <section className="bg-white pt-20 pb-12 border-b border-indigo-50">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-indigo-50">
              <div className="py-4 md:py-0">
                  <h3 className="text-5xl font-serif text-slate-900 mb-2">+1.5k</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Transações Realizadas</p>
              </div>
              <div className="py-4 md:py-0">
                  <h3 className="text-5xl font-serif text-slate-900 mb-2">2Bi</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Volume Geral de Vendas</p>
              </div>
              <div className="py-4 md:py-0">
                  <h3 className="text-5xl font-serif text-slate-900 mb-2">15</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Anos de Excelência</p>
              </div>
          </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 max-w-7xl mx-auto px-6 relative">
          
          {/* Section Header */}
          <div className="mb-12 relative">
              <span className="bg-slate-900 text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6 inline-block">
                  Venda Exclusiva de Imóveis
              </span>
              <p className="text-indigo-600 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Oportunidades de Ouro</p>
              <h2 className="text-4xl md:text-5xl font-black italic text-slate-900 uppercase tracking-tight mb-2">
                  Propriedades Premium
              </h2>
              <div className="w-24 h-2 bg-indigo-500 rounded-full mb-8"></div>
              
              <blockquote className="text-lg text-slate-500 font-serif italic border-l-4 border-indigo-200 pl-6 max-w-2xl">
                  "Nossa curadoria foca em produtividade, localização estratégica e potencial de valorização exponencial."
              </blockquote>
          </div>

          {/* Floating Badge (Curadoria) - Top Rightish */}
          <div className="absolute top-0 right-20 hidden lg:flex w-32 h-32 bg-white rounded-full shadow-2xl items-center justify-center z-20 animate-spin-slow">
               <div className="text-center">
                   <div className="text-2xl mb-1">🏠</div>
                   <p className="text-[8px] font-black uppercase text-indigo-900 leading-tight">Curadoria<br/>Especializada<br/>2024</p>
               </div>
          </div>

          {/* Property Slider / Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[1, 2, 3].map((i) => (
                   <div key={i} className="group relative rounded-[2rem] overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                       <div className="h-96 relative">
                           <img 
                               src={`https://images.unsplash.com/photo-${i === 1 ? '1600607687939-ce8a6c25118c' : i === 2 ? '1600585154340-be6161a56a0c' : '1600047509807-c29dd6b7bc77'}?w=800&q=80`}
                               className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                           />
                           <div className="absolute top-6 left-6">
                               <span className="bg-white/90 backdrop-blur text-slate-900 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                   Importado
                               </span>
                           </div>
                           <div className="absolute top-6 right-6">
                               <span className="bg-black/80 text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                   Cobertura
                               </span>
                           </div>
                       </div>
                       
                       <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/60 to-transparent text-white">
                           <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                               <h3 className="text-2xl font-serif font-bold mb-2">Edifício Horizon</h3>
                               <p className="text-xs text-gray-300 mb-4 line-clamp-2">
                                   Vista panorâmica para o parque, acabamento em mármore importado e automação completa.
                               </p>
                               <div className="flex justify-between items-end border-t border-white/20 pt-4">
                                   <div>
                                       <p className="text-[10px] uppercase opacity-70 mb-1">Valor de Venda</p>
                                       <p className="text-xl font-bold">R$ 4.500.000</p>
                                   </div>
                                   <button className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center hover:bg-white hover:text-indigo-600 transition-colors">
                                       ➝
                                   </button>
                               </div>
                           </div>
                       </div>
                   </div>
               ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-end gap-3 mt-8">
              <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-600 hover:text-indigo-600 transition-colors">←</button>
              <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-600 hover:text-indigo-600 transition-colors">→</button>
          </div>
      </section>

      <footer className="bg-white border-t border-indigo-50 py-12 text-center">
          <p className="font-serif text-2xl text-slate-300">Urban Living</p>
      </footer>
    </div>
  );
};
