
import React, { useState } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";

export const IAStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const generateCopy = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || ''; 
      if (!apiKey) {
         setResult("Erro: Chave de API não configurada (VITE_GEMINI_API_KEY).");
         return;
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const aiPrompt = `Você é um copywriter especialista em mercado imobiliário rural. 
      Gere uma descrição atraente e profissional baseada nestas características: ${prompt}.
      Destaque o potencial de investimento e aptidão da terra.`;

      const aiResult = await model.generateContent(aiPrompt);
      setResult(aiResult.response.text());
    } catch (error) {
      console.error(error);
      setResult("Erro ao conectar com a IA. Verifique o console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl">
        <h2 className="text-3xl font-black mb-2 flex items-center gap-3">✨ IA Studio</h2>
        <p className="text-blue-100 opacity-90">Sua inteligência artificial para acelerar anúncios e converter mais leads.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-6">
          <h3 className="font-bold text-slate-800">Geração de Descrição</h3>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex: Fazenda 500ha, Uberaba, dupla aptidão, 2 rios, casa sede histórica..."
            className="w-full h-40 border-2 border-slate-100 rounded-2xl p-4 text-sm focus:border-primary focus:outline-none transition-all"
          />
          <button 
            onClick={generateCopy}
            disabled={loading}
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-200"
          >
            {loading ? 'Gerando inteligência...' : 'Gerar Texto Profissional'}
          </button>
        </div>

        <div className="bg-slate-50 p-8 rounded-3xl border border-dashed border-slate-200 min-h-[400px]">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-400">
              <div className="animate-spin text-4xl">🪄</div>
              <p className="font-medium">IA pensando nos melhores argumentos...</p>
            </div>
          ) : result ? (
            <div className="space-y-4">
               <div className="flex justify-between items-center">
                 <h4 className="font-bold text-slate-800">Resultado Sugerido</h4>
                 <button className="text-primary text-xs font-bold" onClick={() => navigator.clipboard.writeText(result)}>Copiar</button>
               </div>
               <div className="bg-white p-6 rounded-2xl border shadow-sm text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                 {result}
               </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-400 text-center">
              <div className="text-4xl">🤖</div>
              <p className="text-sm font-medium">Os resultados da IA aparecerão aqui.<br/>Insira os dados do imóvel ao lado.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
