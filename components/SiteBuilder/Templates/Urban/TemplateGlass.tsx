import React from 'react';

export const TemplateGlass: React.FC = () => {
  return (
    <div className="font-sans antialiased bg-slate-50 min-h-screen text-slate-800 selection:bg-purple-500 selection:text-white">
      
      {/* Navbar floating glass */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50">
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl shadow-purple-500/5 rounded-2xl px-8 h-16 flex items-center justify-between">
            <div className="text-2xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                NEXUS
            </div>
            <div className="hidden md:flex gap-8 font-bold text-sm text-slate-600">
                <a href="#" className="hover:text-purple-600 transition-colors">Lançamentos</a>
                <a href="#" className="hover:text-purple-600 transition-colors">Aluguel</a>
                <a href="#" className="hover:text-purple-600 transition-colors">Venda</a>
            </div>
            <button className="bg-slate-900 text-white px-5 py-2 rounded-xl font-bold text-xs hover:bg-slate-800 transition-colors">
                Área do Cliente
            </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen flex flex-col justify-center px-6 overflow-hidden">
        {/* Abstract Blobs */}
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-purple-200/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-200/50 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 pt-20">
            <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 font-bold text-xs mb-6 border border-purple-200">
                    ✨ O Futuro de Morar
                </span>
                <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] mb-8">
                    Smart <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Living.</span>
                </h1>
                <p className="text-xl text-slate-500 mb-10 max-w-md leading-relaxed">
                    Apartamentos conectados e studios de alto padrão nas melhores localizações da cidade.
                </p>
                
                {/* Search Bar Glass */}
                <div className="bg-white/60 backdrop-blur-lg border border-white/50 p-2 rounded-2xl shadow-2xl shadow-purple-500/10 flex">
                    <input 
                        type="text" 
                        placeholder="Onde você quer viver?" 
                        className="bg-transparent flex-1 px-6 outline-none text-slate-700 placeholder:text-slate-400"
                    />
                    <button className="bg-purple-600 hover:bg-purple-700 text-white w-14 h-14 rounded-xl flex items-center justify-center text-xl transition-colors shadow-lg shadow-purple-500/30">
                        🔍
                    </button>
                </div>
            </div>

            <div className="relative">
                <div className="relative z-10 w-full aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl shadow-purple-900/20 border-8 border-white">
                    <img 
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2906&auto=format&fit=crop" 
                        className="w-full h-full object-cover"
                    />
                    {/* Floating Card */}
                    <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/30 p-6 rounded-3xl text-white">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-xs uppercase font-bold tracking-widest opacity-80">Lançamento</p>
                                <p className="text-2xl font-bold">Skyline Tower</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs opacity-80">A partir de</p>
                                <p className="text-xl font-bold">R$ 890k</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-black mb-16 text-center">Coleção Exclusiva</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map(i => (
                    <div key={i} className="group relative rounded-[32px] overflow-hidden bg-white shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-2">
                         <div className="h-[300px] relative overflow-hidden">
                             <img 
                                src={`https://images.unsplash.com/photo-${i === 1 ? '1600596542815-a253cb0ea740' : i === 2 ? '1600585154340-be6161a56a0c' : '1600047509807-c29dd6b7bc77'}?w=800&q=80`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                             />
                             <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
                                 {i === 1 ? 'Venda' : 'Aluguel'}
                             </div>
                         </div>
                         <div className="p-8">
                             <h3 className="text-xl font-bold text-slate-800 mb-2">Residencial Aurora</h3>
                             <p className="text-slate-500 text-sm mb-6">Centro Cívico • 2 Suítes</p>
                             <div className="flex justify-between items-center">
                                 <span className="text-2xl font-black text-slate-900">R$ 1.2M</span>
                                 <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-colors">
                                     →
                                 </button>
                             </div>
                         </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};
