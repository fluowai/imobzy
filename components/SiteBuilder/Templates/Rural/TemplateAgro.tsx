import React from 'react';

export const TemplateAgro: React.FC = () => {
  return (
    <div className="font-sans text-slate-800 bg-white min-h-screen">
      {/* Top Bar - Commodities Ticker */}
      <div className="bg-emerald-900 text-emerald-100 text-xs py-2 px-6 overflow-hidden whitespace-nowrap">
        <div className="animate-marquee inline-block">
            <span className="mx-4">🌱 Soja: R$ 138,50 / sc</span>
            <span className="mx-4">🌽 Milho: R$ 58,20 / sc</span>
            <span className="mx-4">🐮 Boi Gordo: R$ 235,00 / @</span>
            <span className="mx-4">💵 Dólar: R$ 5,05</span>
        </div>
      </div>

      {/* Header */}
      <header className="absolute w-full z-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
            <h1 className="text-3xl font-black text-white tracking-tighter">AGRO<span className="text-emerald-400">BUSINESS</span></h1>
            <nav className="hidden md:flex gap-8 text-white font-bold text-sm tracking-widest uppercase">
                <a href="#" className="hover:text-emerald-400 transition-colors">Fazendas</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Haras</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Leilões</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Contato</a>
            </nav>
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-none font-bold text-sm uppercase transition-colors">
                Anunciar Terra
            </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop" 
            alt="Farm Hero" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-6">
            <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter shadow-black drop-shadow-lg">
                TERRAS PRODUTIVAS
            </h2>
            <p className="text-xl md:text-2xl font-light mb-10 max-w-3xl mx-auto text-emerald-50">
                Especialistas em grandes áreas para soja, pecuária e eucalipto no Mato Grosso e Goiás.
            </p>
            <div className="bg-white/10 backdrop-blur-md p-4 flex flex-col md:flex-row gap-4 max-w-4xl mx-auto border border-white/20">
                <input type="text" placeholder="Localização (Ex: Sorriso, MT)" className="flex-1 bg-white text-slate-900 px-4 py-3 outline-none" />
                <select className="flex-1 bg-white text-slate-900 px-4 py-3 outline-none cursor-pointer">
                    <option>Finalidade: Lavoura</option>
                    <option>Finalidade: Pecuária</option>
                </select>
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 font-bold uppercase w-full md:w-auto">
                    BUSCAR
                </button>
            </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
            <div>
                <h3 className="text- emerald-800 text-sm font-bold uppercase tracking-widest mb-2">Oportunidades</h3>
                <h2 className="text-4xl font-black text-slate-900">Fazendas em Destaque</h2>
            </div>
            <a href="#" className="font-bold text-emerald-700 hover:underline">Ver todas →</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[1, 2, 3].map(i => (
                <div key={i} className="group cursor-pointer">
                    <div className="relative overflow-hidden h-[400px] mb-6">
                        <img 
                            src={`https://images.unsplash.com/photo-${i === 1 ? '1625246333031-40c20e50f38b' : i === 2 ? '1500076656116-558758c991c1' : '1500382017468-9049fed747ef'}?w=800&q=80`}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 uppercase">
                            Lavoura
                        </div>
                        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                            <p className="font-bold text-2xl">Fazenda Santa Fé</p>
                            <p className="text-emerald-300 text-sm">Sorriso - MT</p>
                        </div>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-200 pt-4">
                        <div className="text-slate-500 text-sm">
                            <span className="font-bold text-slate-900 text-lg">2.500</span> Hectares
                        </div>
                        <div className="text-emerald-800 font-bold text-lg">
                            R$ 150.000.000
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
             <div>
                <p className="text-5xl font-black text-emerald-500 mb-2">150+</p>
                <p className="text-slate-400 uppercase text-xs tracking-widest">Fazendas Vendidas</p>
             </div>
             <div>
                <p className="text-5xl font-black text-emerald-500 mb-2">500k</p>
                <p className="text-slate-400 uppercase text-xs tracking-widest">Hectares Negociados</p>
             </div>
             <div>
                <p className="text-5xl font-black text-emerald-500 mb-2">20</p>
                <p className="text-slate-400 uppercase text-xs tracking-widest">Anos de Mercado</p>
             </div>
             <div>
                <p className="text-5xl font-black text-emerald-500 mb-2">MT/GO</p>
                <p className="text-slate-400 uppercase text-xs tracking-widest">Atuação Regional</p>
             </div>
        </div>
      </section>
    </div>
  );
};
