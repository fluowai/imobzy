export interface Property {
  id: string;
  type: 'rural' | 'urban';
  category: string;
  title: string;
  location: {
    city: string;
    state: string;
    neighborhood?: string;
  };
  price: number;
  area: number;
  areaUnit: 'hectares' | 'm²';
  bedrooms?: number;
  bathrooms?: number;
  features: string[];
  description: string;
  images: string[];
  highlights: string[];
}

// High-quality Unsplash images for rural properties
const RURAL_IMAGES = {
  fazendaGado: [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80', // Aerial farm view
    'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&q=80', // Cattle grazing
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80', // Sunset farm
    'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1920&q=80', // Farm landscape
  ],
  sitioEcologico: [
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1920&q=80', // Forest lake
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80', // Green forest
    'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1920&q=80', // Mountain landscape
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80', // Nature path
  ],
  haras: [
    'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=1920&q=80', // Horse in field
    'https://images.unsplash.com/photo-1551857601-e0c6d1e2c2c3?w=1920&q=80', // Horses running
    'https://images.unsplash.com/photo-1598632640487-6ea4a4e8b6f0?w=1920&q=80', // Stable
    'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=1920&q=80', // Horse portrait
  ],
  fazendaCafe: [
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&q=80', // Coffee plantation
    'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=1920&q=80', // Coffee beans
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80', // Plantation rows
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&q=80', // Coffee farm
  ],
  chacaraLazer: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80', // Modern country house
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80', // Pool and garden
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80', // Outdoor area
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80', // Country house
  ],
};

// High-quality Unsplash images for urban properties
const URBAN_IMAGES = {
  apartamentoLuxo: [
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=80', // Luxury living room
    'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80', // Modern kitchen
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80', // Bedroom
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=80', // Balcony view
  ],
  casaCondominio: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80', // Modern house exterior
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80', // Pool area
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&q=80', // Living room
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80', // Kitchen
  ],
  coberturaVistaMar: [
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80', // Penthouse view
    'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80', // Luxury interior
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80', // Terrace
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80', // Ocean view
  ],
  loftModerno: [
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=80', // Loft interior
    'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=1920&q=80', // Industrial style
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80', // Open space
    'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80', // Modern kitchen
  ],
  casaTerrea: [
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80', // Single story house
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&q=80', // Living area
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80', // Backyard
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80', // Front view
  ],
};

export const mockProperties: Property[] = [
  // RURAL PROPERTIES
  {
    id: 'fazenda-001',
    type: 'rural',
    category: 'Fazenda de Gado',
    title: 'Fazenda Santa Helena - Pecuária de Alto Padrão',
    location: {
      city: 'Goiânia',
      state: 'GO',
    },
    price: 15000000,
    area: 500,
    areaUnit: 'hectares',
    features: [
      'Pasto formado (Brachiaria)',
      '3 casas de alvenaria',
      'Rio perene',
      'Energia elétrica trifásica',
      'Curral coberto',
      'Açude',
      'Cercas em bom estado',
    ],
    description: 'Magnífica fazenda de pecuária com infraestrutura completa. Localizada em região estratégica de Goiás, com acesso asfaltado e próxima a centros urbanos. Ideal para pecuária de corte ou leite.',
    images: RURAL_IMAGES.fazendaGado,
    highlights: [
      '500 hectares de pasto formado',
      'Capacidade para 1.200 cabeças',
      'Água abundante o ano todo',
      'ROI estimado: 8-12% ao ano',
    ],
  },
  {
    id: 'sitio-002',
    type: 'rural',
    category: 'Sítio Ecológico',
    title: 'Refúgio Verde - Paraíso Ecológico',
    location: {
      city: 'Pirenópolis',
      state: 'GO',
    },
    price: 2500000,
    area: 50,
    areaUnit: 'hectares',
    features: [
      'Mata nativa preservada',
      'Cachoeira privativa',
      'Casa principal 250m²',
      '2 chalés para hóspedes',
      'Pomar orgânico',
      'Sistema solar',
      'Poço artesiano',
    ],
    description: 'Sítio ecológico único em Pirenópolis, perfeito para ecoturismo ou residência de alto padrão. Natureza preservada, cachoeira exclusiva e infraestrutura sustentável.',
    images: RURAL_IMAGES.sitioEcologico,
    highlights: [
      'Cachoeira privativa de 15 metros',
      '80% de mata nativa preservada',
      'Potencial para ecoturismo',
      'A 8km do centro histórico',
    ],
  },
  {
    id: 'haras-003',
    type: 'rural',
    category: 'Haras',
    title: 'Haras Estrela do Sul - Criação de Cavalos',
    location: {
      city: 'Brasília',
      state: 'DF',
    },
    price: 8000000,
    area: 200,
    areaUnit: 'hectares',
    features: [
      'Baias cobertas (40 unidades)',
      'Picadeiro coberto',
      'Pista de treinamento',
      'Casa sede 400m²',
      'Alojamento funcionários',
      'Veterinária equipada',
      'Pasto rotacionado',
    ],
    description: 'Haras completo e moderno, preparado para criação de cavalos de raça. Infraestrutura de primeiro mundo, localização privilegiada próxima a Brasília.',
    images: RURAL_IMAGES.haras,
    highlights: [
      '40 baias cobertas e equipadas',
      'Picadeiro profissional 20x60m',
      'Veterinária completa',
      'A 30km de Brasília',
    ],
  },
  {
    id: 'cafe-004',
    type: 'rural',
    category: 'Fazenda de Café',
    title: 'Fazenda Café Premium - Produção Especial',
    location: {
      city: 'Patrocínio',
      state: 'MG',
    },
    price: 25000000,
    area: 1000,
    areaUnit: 'hectares',
    features: [
      '600 hectares de café plantado',
      'Variedades especiais (Bourbon, Catuaí)',
      'Terreiro suspenso',
      'Tulha moderna',
      'Irrigação por gotejamento',
      'Certificação orgânica',
      'Casa sede histórica',
    ],
    description: 'Uma das mais tradicionais fazendas de café especial do Sul de Minas. Produção de cafés premiados, infraestrutura completa e gestão profissional.',
    images: RURAL_IMAGES.fazendaCafe,
    highlights: [
      'Produção: 30.000 sacas/ano',
      'Cafés especiais pontuação 85+',
      'Certificação orgânica e sustentável',
      'Contratos de exportação ativos',
    ],
  },
  {
    id: 'chacara-005',
    type: 'rural',
    category: 'Chácara de Lazer',
    title: 'Chácara Recanto do Sol - Lazer e Conforto',
    location: {
      city: 'Caldas Novas',
      state: 'GO',
    },
    price: 1800000,
    area: 10,
    areaUnit: 'hectares',
    features: [
      'Casa principal 300m²',
      'Piscina aquecida',
      'Churrasqueira gourmet',
      'Campo de futebol',
      'Quadra poliesportiva',
      'Lago ornamental',
      'Área de camping',
    ],
    description: 'Chácara de lazer completa em Caldas Novas, ideal para família ou investimento em turismo. Infraestrutura de resort, próxima às águas termais.',
    images: RURAL_IMAGES.chacaraLazer,
    highlights: [
      'Piscina aquecida com água termal',
      'Infraestrutura completa de lazer',
      'A 5km do centro turístico',
      'Potencial para aluguel temporada',
    ],
  },

  // URBAN PROPERTIES
  {
    id: 'apto-001',
    type: 'urban',
    category: 'Apartamento de Luxo',
    title: 'Residencial Infinity - Cobertura Duplex',
    location: {
      city: 'São Paulo',
      state: 'SP',
      neighborhood: 'Jardins',
    },
    price: 8500000,
    area: 400,
    areaUnit: 'm²',
    bedrooms: 4,
    bathrooms: 5,
    features: [
      '4 suítes com closet',
      'Living 3 ambientes',
      'Cozinha gourmet',
      'Home theater',
      'Piscina privativa',
      'Sauna',
      '6 vagas de garagem',
      'Automação completa',
    ],
    description: 'Cobertura duplex ultra luxuosa nos Jardins. Acabamento impecável, vista panorâmica, e todas as comodidades de um resort. O ápice do luxo paulistano.',
    images: URBAN_IMAGES.apartamentoLuxo,
    highlights: [
      'Vista 360° da cidade',
      'Piscina privativa no terraço',
      'Automação Lutron completa',
      'Condomínio com spa e academia',
    ],
  },
  {
    id: 'casa-002',
    type: 'urban',
    category: 'Casa em Condomínio',
    title: 'Alphaville Residencial 10 - Casa Moderna',
    location: {
      city: 'Barueri',
      state: 'SP',
      neighborhood: 'Alphaville',
    },
    price: 4200000,
    area: 450,
    areaUnit: 'm²',
    bedrooms: 5,
    bathrooms: 6,
    features: [
      '5 suítes',
      'Piscina aquecida',
      'Espaço gourmet',
      'Home office',
      'Adega climatizada',
      'Jardim paisagístico',
      'Aquecimento solar',
      'Sistema de segurança',
    ],
    description: 'Casa moderna em condomínio de alto padrão no Alphaville. Projeto arquitetônico premiado, acabamento de primeira e área de lazer completa.',
    images: URBAN_IMAGES.casaCondominio,
    highlights: [
      'Projeto arquitetônico exclusivo',
      'Condomínio com clube completo',
      'Segurança 24h',
      'Próximo a escolas internacionais',
    ],
  },
  {
    id: 'cobertura-003',
    type: 'urban',
    category: 'Cobertura Vista Mar',
    title: 'Ocean View Residence - Frente Mar',
    location: {
      city: 'Balneário Camboriú',
      state: 'SC',
      neighborhood: 'Barra Sul',
    },
    price: 12000000,
    area: 500,
    areaUnit: 'm²',
    bedrooms: 5,
    bathrooms: 6,
    features: [
      'Vista mar frontal',
      'Piscina infinity no terraço',
      'Deck com jacuzzi',
      'Churrasqueira gourmet',
      'Sala de massagem',
      'Elevador privativo',
      '8 vagas de garagem',
      'Gerador próprio',
    ],
    description: 'Cobertura espetacular frente mar em Balneário Camboriú. Vista deslumbrante, acabamento de altíssimo padrão e localização privilegiada na Barra Sul.',
    images: URBAN_IMAGES.coberturaVistaMar,
    highlights: [
      'Vista mar 180° sem obstrução',
      'Piscina infinity no último andar',
      'Praia a 50 metros',
      'Edifício com heliponto',
    ],
  },
  {
    id: 'loft-004',
    type: 'urban',
    category: 'Loft Moderno',
    title: 'Urban Loft - Estilo Industrial Chic',
    location: {
      city: 'Porto Alegre',
      state: 'RS',
      neighborhood: 'Moinhos de Vento',
    },
    price: 1500000,
    area: 120,
    areaUnit: 'm²',
    bedrooms: 1,
    bathrooms: 2,
    features: [
      'Pé direito duplo',
      'Mezanino',
      'Cozinha americana',
      'Acabamento industrial',
      'Janelas amplas',
      'Vaga de garagem',
      'Depósito privativo',
    ],
    description: 'Loft moderno com design industrial no coração de Moinhos de Vento. Perfeito para profissionais modernos que valorizam estilo e localização.',
    images: URBAN_IMAGES.loftModerno,
    highlights: [
      'Pé direito 6 metros',
      'Design industrial autêntico',
      'Bairro nobre de Porto Alegre',
      'A 2 quadras do Parcão',
    ],
  },
  {
    id: 'casa-005',
    type: 'urban',
    category: 'Casa Térrea',
    title: 'Residencial Jardim Europa - Casa Térrea Premium',
    location: {
      city: 'Curitiba',
      state: 'PR',
      neighborhood: 'Ecoville',
    },
    price: 3200000,
    area: 380,
    areaUnit: 'm²',
    bedrooms: 4,
    bathrooms: 4,
    features: [
      '4 suítes',
      'Piscina com raia',
      'Espaço gourmet integrado',
      'Jardim de inverno',
      'Home theater',
      'Aquecimento central',
      'Energia solar',
      'Sistema de irrigação',
    ],
    description: 'Casa térrea de alto padrão no Ecoville. Projeto moderno, funcional e sustentável. Perfeita para quem busca conforto e praticidade.',
    images: URBAN_IMAGES.casaTerrea,
    highlights: [
      'Projeto térreo acessível',
      'Energia solar completa',
      'Bairro planejado e arborizado',
      'Próximo a parques e escolas',
    ],
  },
];

export function getPropertyById(id: string): Property | undefined {
  return mockProperties.find(p => p.id === id);
}

export function getPropertiesByType(type: 'rural' | 'urban'): Property[] {
  return mockProperties.filter(p => p.type === type);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
  }).format(price);
}

export function formatArea(area: number, unit: 'hectares' | 'm²'): string {
  if (unit === 'hectares') {
    return `${area.toLocaleString('pt-BR')} hectares`;
  }
  return `${area.toLocaleString('pt-BR')} m²`;
}
