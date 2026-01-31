import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the API client
// Note: In a real app, use import.meta.env.VITE_GEMINI_API_KEY
// For this demo, we'll try to use the key if available, or mock if not.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''; 

// We can't easily initialize the client without a key safely in frontend without exposing it.
// For this "Antigravity" demo, we will simulate the AI call if no key is present,
// effectively mocking it for the user unless they set the key.

export interface PropertyData {
  title: string;
  classification: string;
  area: number;
  unit: string;
  topography?: string;
  resources?: string[];
  infrastructure?: string[];
  city?: string;
}

export const generatePropertyDescription = async (data: PropertyData): Promise<string> => {
  // Simulator for when no API key is present
  if (!API_KEY || API_KEY === 'YOUR_API_KEY') {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`⭐⭐ OPORTUNIDADE ÚNICA: ${data.classification.toUpperCase()} DE ALTO PADRÃO ⭐⭐

Descubra o potencial desta incrível propriedade com ${data.area} ${data.unit}, perfeitamente situada.

✅ Destaques Imperdíveis:
${data.topography ? `- Topografia: ${data.topography} favorável para diversas atividades.` : ''}
${data.resources?.length ? `- Riqueza Hídrica: Conta com ${data.resources.join(', ')}.` : ''}
${data.infrastructure?.length ? `- Infraestrutura Completa: ${data.infrastructure.join(', ')}.` : ''}

Ideal para quem busca produtividade e valorização. A documentação está 100% em dia.
Não perca a chance de investir no agronegócio com segurança!

Agende sua visita hoje mesmo.`);
      }, 1500);
    });
  }

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Atue como um copywriter especialista em imóveis rurais de alto padrão.
      Escreva uma descrição persuasiva para venda de um imóvel com os seguintes dados:
      
      - Tipo: ${data.classification}
      - Título Sugerido: ${data.title}
      - Área Total: ${data.area} ${data.unit}
      - Topografia: ${data.topography || 'Não informada'}
      - Recursos Hídricos: ${data.resources?.join(', ') || 'Não informado'}
      - Infraestrutura: ${data.infrastructure?.join(', ') || 'Não informado'}
      
      Use emojis, bullets points para destaques e uma linguagem vendedora, focada em investidores do agro.
      O texto deve ter 3 parágrafos curtos e uma lista de destaques.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error generating description:", error);
    return "Erro ao gerar descrição. Por favor, tente novamente ou verifique sua chave de API.";
  }
};
