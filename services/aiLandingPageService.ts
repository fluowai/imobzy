import Groq from 'groq-sdk';
import { Property } from './mockPropertyService';

// Initialize Groq client
const getGroqClient = () => {
  const apiKey = localStorage.getItem('imobzy_api_keys');
  
  if (apiKey) {
    try {
      const keys = JSON.parse(apiKey);
      const groqKey = keys.find((k: any) => k.id === 'groq');
      
      if (groqKey?.key) {
        return new Groq({
          apiKey: groqKey.key,
          dangerouslyAllowBrowser: true, // For client-side usage
        });
      }
    } catch (error) {
      console.error('Error loading Groq API key:', error);
    }
  }
  
  // Fallback to environment variable
  const envKey = import.meta.env.VITE_GROQ_API_KEY;
  if (envKey) {
    return new Groq({
      apiKey: envKey,
      dangerouslyAllowBrowser: true,
    });
  }
  
  throw new Error('Groq API key not configured. Please add it in Super Admin → API Keys');
};

// Model selection - Updated to current Groq models (Jan 2026)
// Using stable, non-deprecated models
const MODELS = {
  FAST: 'llama-3.3-70b-versatile',      // Fast and versatile (recommended)
  BALANCED: 'llama-3.3-70b-versatile',  // Best quality/speed balance
  QUALITY: 'llama-3.3-70b-versatile',   // Highest quality (same as balanced for now)
};


export interface LandingPageContent {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  description: {
    intro: string;
    story: string;
    conclusion: string;
  };
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  benefits: string[];
  callToAction: {
    primary: string;
    secondary: string;
    urgency: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

/**
 * Generate hero section content (headline + subheadline + CTA)
 */
export async function generateHeroContent(property: Property): Promise<LandingPageContent['hero']> {
  const groq = getGroqClient();
  
  const prompt = `Você é um especialista em copywriting imobiliário e marketing de conversão.

Crie conteúdo IMPACTANTE para o HERO de uma landing page do seguinte imóvel:

**Tipo**: ${property.category}
**Localização**: ${property.location.city}, ${property.location.state}
**Área**: ${property.area} ${property.areaUnit}
**Preço**: R$ ${property.price.toLocaleString('pt-BR')}
**Destaques**: ${property.highlights.join(', ')}

Gere em formato JSON:
{
  "headline": "Headline impactante (máx 12 palavras, foco em BENEFÍCIO e EMOÇÃO)",
  "subheadline": "Subheadline persuasiva (máx 25 palavras, crie DESEJO)",
  "cta": "Call-to-action urgente (máx 5 palavras, ação clara)"
}

REGRAS:
- Headline deve causar IMPACTO emocional
- Use palavras poderosas: exclusivo, único, paraíso, investimento
- Subheadline deve criar DESEJO e mostrar VALOR
- CTA deve ter URGÊNCIA e ser ACIONÁVEL
- Foco em BENEFÍCIOS, não características
- Tom: profissional mas emocional

Retorne APENAS o JSON, sem explicações.`;

  const response = await groq.chat.completions.create({
    model: MODELS.BALANCED,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.8,
    max_tokens: 300,
  });

  const content = response.choices[0]?.message?.content || '';
  
  try {
    return JSON.parse(content);
  } catch (error) {
    // Fallback if JSON parsing fails
    return {
      headline: property.title,
      subheadline: property.description.substring(0, 150),
      cta: 'Agendar Visita',
    };
  }
}

/**
 * Generate property description (storytelling approach)
 */
export async function generateDescription(property: Property): Promise<LandingPageContent['description']> {
  const groq = getGroqClient();
  
  const prompt = `Você é um redator especializado em storytelling imobiliário.

Crie uma DESCRIÇÃO PERSUASIVA para este imóvel:

**Tipo**: ${property.category}
**Localização**: ${property.location.city}, ${property.location.state}${property.location.neighborhood ? `, ${property.location.neighborhood}` : ''}
**Área**: ${property.area} ${property.areaUnit}
**Características**: ${property.features.join(', ')}
**Destaques**: ${property.highlights.join(', ')}

Gere em formato JSON:
{
  "intro": "Parágrafo de abertura (2-3 frases, crie CONEXÃO emocional)",
  "story": "Parágrafo principal (4-5 frases, conte uma HISTÓRIA, descreva a EXPERIÊNCIA de viver/investir)",
  "conclusion": "Parágrafo de fechamento (2-3 frases, reforce o VALOR e crie URGÊNCIA)"
}

REGRAS:
- Use STORYTELLING, não apenas liste características
- Descreva a EXPERIÊNCIA, não o imóvel
- Crie imagens mentais vívidas
- Foco em LIFESTYLE e BENEFÍCIOS
- Tom: inspirador, aspiracional
- Evite clichês genéricos

Retorne APENAS o JSON, sem explicações.`;

  const response = await groq.chat.completions.create({
    model: MODELS.BALANCED,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.85,
    max_tokens: 600,
  });

  const content = response.choices[0]?.message?.content || '';
  
  try {
    return JSON.parse(content);
  } catch (error) {
    return {
      intro: property.description,
      story: `Este ${property.category.toLowerCase()} oferece uma oportunidade única de investimento ou moradia.`,
      conclusion: 'Entre em contato para mais informações e agende sua visita.',
    };
  }
}

/**
 * Generate feature highlights with icons
 */
export async function generateFeatures(property: Property): Promise<LandingPageContent['features']> {
  const groq = getGroqClient();
  
  const prompt = `Você é um especialista em UX e marketing imobiliário.

Crie 5 FEATURES destacadas para este imóvel:

**Tipo**: ${property.category}
**Características**: ${property.features.join(', ')}
**Destaques**: ${property.highlights.join(', ')}

Gere em formato JSON (array de 5 objetos):
[
  {
    "title": "Título curto (3-5 palavras)",
    "description": "Descrição do benefício (1 frase curta)",
    "icon": "emoji apropriado"
  }
]

REGRAS:
- Foque nos 5 MAIORES benefícios
- Título deve ser IMPACTANTE
- Descrição deve mostrar VALOR, não característica
- Use emojis relevantes e profissionais
- Priorize: localização, ROI, exclusividade, infraestrutura, lifestyle

Retorne APENAS o JSON array, sem explicações.`;

  const response = await groq.chat.completions.create({
    model: MODELS.FAST, // Use fast model for features
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_tokens: 500,
  });

  const content = response.choices[0]?.message?.content || '';
  
  try {
    return JSON.parse(content);
  } catch (error) {
    // Fallback features
    return property.features.slice(0, 5).map((feature, index) => ({
      title: feature,
      description: `Benefício exclusivo deste imóvel`,
      icon: ['🏡', '✨', '🌟', '💎', '🎯'][index],
    }));
  }
}

/**
 * Generate SEO metadata
 */
export async function generateSEO(property: Property): Promise<LandingPageContent['seo']> {
  const groq = getGroqClient();
  
  const prompt = `Você é um especialista em SEO imobiliário.

Crie metadados SEO otimizados para este imóvel:

**Tipo**: ${property.category}
**Localização**: ${property.location.city}, ${property.location.state}
**Área**: ${property.area} ${property.areaUnit}
**Preço**: R$ ${property.price.toLocaleString('pt-BR')}

Gere em formato JSON:
{
  "title": "Título SEO (máx 60 caracteres, inclua localização e tipo)",
  "description": "Meta description (máx 155 caracteres, persuasiva e com CTA)",
  "keywords": ["palavra-chave 1", "palavra-chave 2", ...] (10 keywords relevantes)
}

REGRAS:
- Title deve incluir: tipo + localização + diferencial
- Description deve ser persuasiva e incluir CTA
- Keywords: long-tail, específicas, alta intenção de compra
- Foco em termos de busca locais

Retorne APENAS o JSON, sem explicações.`;

  const response = await groq.chat.completions.create({
    model: MODELS.FAST,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.6,
    max_tokens: 400,
  });

  const content = response.choices[0]?.message?.content || '';
  
  try {
    return JSON.parse(content);
  } catch (error) {
    return {
      title: `${property.category} em ${property.location.city} - ${property.area} ${property.areaUnit}`,
      description: property.description.substring(0, 155),
      keywords: [property.category, property.location.city, property.location.state],
    };
  }
}

/**
 * Generate complete landing page content (all sections)
 */
export async function generateCompleteLandingPage(
  property: Property,
  onProgress?: (step: string, progress: number) => void
): Promise<LandingPageContent> {
  try {
    onProgress?.('Gerando headline e CTA...', 20);
    const hero = await generateHeroContent(property);
    
    onProgress?.('Criando descrição persuasiva...', 40);
    const description = await generateDescription(property);
    
    onProgress?.('Destacando benefícios...', 60);
    const features = await generateFeatures(property);
    
    onProgress?.('Otimizando SEO...', 80);
    const seo = await generateSEO(property);
    
    onProgress?.('Finalizando...', 100);
    
    return {
      hero,
      description,
      features,
      benefits: property.highlights,
      callToAction: {
        primary: hero.cta,
        secondary: 'Solicitar Mais Informações',
        urgency: 'Vagas limitadas - Agende sua visita hoje!',
      },
      seo,
    };
  } catch (error) {
    console.error('Error generating landing page:', error);
    throw new Error('Erro ao gerar conteúdo. Verifique se a chave Groq está configurada.');
  }
}

/**
 * Regenerate specific section
 */
export async function regenerateSection(
  property: Property,
  section: 'hero' | 'description' | 'features' | 'seo'
): Promise<any> {
  switch (section) {
    case 'hero':
      return generateHeroContent(property);
    case 'description':
      return generateDescription(property);
    case 'features':
      return generateFeatures(property);
    case 'seo':
      return generateSEO(property);
    default:
      throw new Error('Invalid section');
  }
}
