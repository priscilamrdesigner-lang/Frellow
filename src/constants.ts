import { ClientType, ComplexityLevel, DeliveryType, ServiceDefinition, Tool, UrgencyLevel, IAMotionTool, IATokenPackage } from './types';

export const SERVICES: ServiceDefinition[] = [
  // SOCIAL MEDIA - EXCLUSIVO PACOTES PARA NEGÓCIOS LOCAIS
  { id: 'sm-pkg-8', name: 'Pacote Mensal: 8 Posts (2x/semana)', category: 'Social Media', baseValue: 600, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Simples', isFixedPrice: true },
  { id: 'sm-pkg-12', name: 'Pacote Mensal: 12 Posts (3x/semana)', category: 'Social Media', baseValue: 850, estimatedHours: 9, estimatedMinutes: 0, suggestedComplexity: 'Média', isFixedPrice: true },
  { id: 'sm-pkg-16', name: 'Pacote Mensal: 16 Posts (4x/semana)', category: 'Social Media', baseValue: 1100, estimatedHours: 12, estimatedMinutes: 0, suggestedComplexity: 'Média', isFixedPrice: true },
  { id: 'sm-pkg-20', name: 'Pacote Mensal: 20 Posts (5x/semana)', category: 'Social Media', baseValue: 1350, estimatedHours: 15, estimatedMinutes: 0, suggestedComplexity: 'Alta', isFixedPrice: true },
  { id: 'sm-pkg-24', name: 'Pacote Mensal: 24 Posts (6x/semana)', category: 'Social Media', baseValue: 1600, estimatedHours: 18, estimatedMinutes: 0, suggestedComplexity: 'Alta', isFixedPrice: true },
  { id: 'sm-story', name: 'Arte Story / WhatsApp Status (Avulso)', category: 'Social Media', baseValue: 50, estimatedHours: 0, estimatedMinutes: 30, suggestedComplexity: 'Simples' },
  { id: 'sm-carrossel', name: 'Carrossel Estratégico (Adicional)', category: 'Social Media', baseValue: 130, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'sm-gestao', name: 'Gestão Completa RS (Saquarema)', category: 'Social Media', baseValue: 1200, estimatedHours: 20, estimatedMinutes: 0, suggestedComplexity: 'Alta', isFixedPrice: true },
  { id: 'sm-planejamento', name: 'Planejamento de Conteúdo', category: 'Social Media', baseValue: 150, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'sm-calendario', name: 'Calendário Editorial', category: 'Social Media', baseValue: 80, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'sm-edicao-reels', name: 'Edição de Reels / TikTok', category: 'Social Media', baseValue: 120, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'sm-bio', name: 'Otimização de Bio + Link', category: 'Social Media', baseValue: 70, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'sm-kit', name: 'Kit Social Media Inicial', category: 'Social Media', baseValue: 450, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Média' },

  // DESIGN DIGITAL (SAQUAREMA REF: Cardápio R$250)
  { id: 'dd-cardapio', name: 'Cardápio Digital Interativo', category: 'Design Digital', baseValue: 250, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'dd-apresentacao', name: 'Apresentação Comercial/PDF', category: 'Design Digital', baseValue: 350, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'dd-banner', name: 'Banner Digital / Site', category: 'Design Digital', baseValue: 80, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'dd-flyer', name: 'Flyer Digital para Eventos', category: 'Design Digital', baseValue: 90, estimatedHours: 1, estimatedMinutes: 30, suggestedComplexity: 'Simples' },
  { id: 'dd-ebook', name: 'Diagramação de E-book', category: 'Design Digital', baseValue: 450, estimatedHours: 8, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'dd-convite', name: 'Convite Digital Animado', category: 'Design Digital', baseValue: 70, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'dd-thumb', name: 'Thumbnail para YouTube', category: 'Design Digital', baseValue: 60, estimatedHours: 0, estimatedMinutes: 45, suggestedComplexity: 'Simples' },
  { id: 'dd-whatsapp', name: 'Catálogo WhatsApp Business', category: 'Design Digital', baseValue: 150, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Média' },

  // DESIGN IMPRESSO (SAQUAREMA REF: Cartaz R$60, Complexo R$130, Panfleto R$150, Cartão R$100, Lona R$160)
  { id: 'di-cartaz-simples', name: 'Cartaz de Oferta / Encarte (Simples)', category: 'Design Impresso', baseValue: 60, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'di-cartaz-comp', name: 'Cartaz Promocional (Complexo/Itens)', category: 'Design Impresso', baseValue: 130, estimatedHours: 2, estimatedMinutes: 30, suggestedComplexity: 'Média' },
  { id: 'di-panfleto', name: 'Panfleto / Flyer (Frente e Verso)', category: 'Design Impresso', baseValue: 150, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'di-cartao', name: 'Cartão de Visita / Tag de Roupa', category: 'Design Impresso', baseValue: 100, estimatedHours: 1, estimatedMinutes: 30, suggestedComplexity: 'Simples' },
  { id: 'di-banner', name: 'Lona / Banner de Fachada', category: 'Design Impresso', baseValue: 160, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'di-adesivo', name: 'Adesivo / Rótulo de Produto', category: 'Design Impresso', baseValue: 80, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'di-outdoor', name: 'Outdoor / Placa de Rua', category: 'Design Impresso', baseValue: 400, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'di-faixa', name: 'Faixa de Divulgação', category: 'Design Impresso', baseValue: 120, estimatedHours: 1, estimatedMinutes: 30, suggestedComplexity: 'Simples' },
  { id: 'di-cardapio', name: 'Cardápio Impresso (Plastificado)', category: 'Design Impresso', baseValue: 350, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'di-folder', name: 'Folder (Dobra)', category: 'Design Impresso', baseValue: 250, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'di-papel-timbrado', name: 'Papel Timbrado / Timbre', category: 'Design Impresso', baseValue: 100, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'di-tag', name: 'Tag de Preço / Personalizada', category: 'Design Impresso', baseValue: 80, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples' },

  // IDENTIDADE VISUAL (SAQUAREMA REF: Logo R$500, Completa R$1200)
  { id: 'iv-logo-simples', name: 'Logotipo Profissional (Simples)', category: 'Identidade Visual', baseValue: 500, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'iv-kit', name: 'Identidade Visual Completa (Saquarema Premium)', category: 'Identidade Visual', baseValue: 1200, estimatedHours: 15, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'iv-manual', name: 'Manual de Identidade Visual', category: 'Identidade Visual', baseValue: 400, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'iv-paleta', name: 'Estudo de Cores e Tipografia', category: 'Identidade Visual', baseValue: 200, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'iv-redesign', name: 'Redesign e Modernização de Marca', category: 'Identidade Visual', baseValue: 1000, estimatedHours: 12, estimatedMinutes: 0, suggestedComplexity: 'Alta' },

  // EDIÇÃO E MANIPULAÇÃO
  { id: 'em-edicao', name: 'Edição de Imagem Avançada', category: 'Edição e Manipulação', baseValue: 80, estimatedHours: 1, estimatedMinutes: 30, suggestedComplexity: 'Média' },
  { id: 'em-remocao', name: 'Remoção de Fundo / Recorte', category: 'Edição e Manipulação', baseValue: 25, estimatedHours: 0, estimatedMinutes: 15, suggestedComplexity: 'Simples' },
  { id: 'em-restauracao', name: 'Restauração de Foto Antiga', category: 'Edição e Manipulação', baseValue: 200, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'em-manipulacao', name: 'Manipulação de Photoshop Criativa', category: 'Edição e Manipulação', baseValue: 350, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'em-tratamento', name: 'Tratamento de Pele / Produto', category: 'Edição e Manipulação', baseValue: 120, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Média' },

  // VÍDEO E MOTION
  { id: 'vm-curto', name: 'Vídeo Institucional Curto', category: 'Vídeo e Motion', baseValue: 180, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'vm-reels', name: 'Edição Dinâmica TikTok/Reels', category: 'Vídeo e Motion', baseValue: 150, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'vm-motion', name: 'Motion Graphics / Lettering', category: 'Vídeo e Motion', baseValue: 400, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'vm-vinheta', name: 'Vinheta de Marca Animada', category: 'Vídeo e Motion', baseValue: 300, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },

  // ILUSTRAÇÃO E CRIATIVO
  { id: 'ic-estampa', name: 'Design de Estampa para T-Shirts', category: 'Ilustração e Criativo', baseValue: 250, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'ic-camiseta', name: 'Arte Completa para Camiseta', category: 'Ilustração e Criativo', baseValue: 180, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'ic-caneca', name: 'Arte para Brinde / Caneca', category: 'Ilustração e Criativo', baseValue: 80, estimatedHours: 1, estimatedMinutes: 30, suggestedComplexity: 'Simples' },
  { id: 'ic-poster', name: 'Poster / Arte Comercial de Parede', category: 'Ilustração e Criativo', baseValue: 250, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  
  // MOTION DESIGN COM IA
  { id: 'mi-simples', name: 'Motion Simples', category: 'Motion Design com IA', baseValue: 120, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'mi-premium', name: 'Motion Premium', category: 'Motion Design com IA', baseValue: 300, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Premium' },
  { id: 'mi-reels', name: 'Reels Animado', category: 'Motion Design com IA', baseValue: 250, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mi-promo', name: 'Vídeo Promocional', category: 'Motion Design com IA', baseValue: 400, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mi-ad', name: 'Anúncio em Motion', category: 'Motion Design com IA', baseValue: 350, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'mi-story', name: 'Story Animado', category: 'Motion Design com IA', baseValue: 150, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'mi-produto', name: 'Motion para Produto', category: 'Motion Design com IA', baseValue: 300, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mi-restaurante', name: 'Motion para Restaurante', category: 'Motion Design com IA', baseValue: 280, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mi-ecommerce', name: 'Motion para Ecommerce', category: 'Motion Design com IA', baseValue: 320, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mi-cine', name: 'Motion Cinematográfico', category: 'Motion Design com IA', baseValue: 800, estimatedHours: 12, estimatedMinutes: 0, suggestedComplexity: 'Premium' },
  { id: 'mi-loop', name: 'Loop Animado', category: 'Motion Design com IA', baseValue: 180, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'mi-ia-curto', name: 'Vídeo IA Curto', category: 'Motion Design com IA', baseValue: 200, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mi-comercial', name: 'Comercial IA', category: 'Motion Design com IA', baseValue: 600, estimatedHours: 10, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'mi-trafego', name: 'Motion para Tráfego Pago', category: 'Motion Design com IA', baseValue: 350, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Alta' },

  // MOTION DESIGN IA (FLOW / GOOGLE VEO)
  { id: 'mdia-simples', name: 'Motion simples', category: 'Motion Design IA', baseValue: 180, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'mdia-premium', name: 'Motion premium', category: 'Motion Design IA', baseValue: 500, estimatedHours: 8, estimatedMinutes: 0, suggestedComplexity: 'Premium' },
  { id: 'mdia-intro', name: 'Intro animada', category: 'Motion Design IA', baseValue: 250, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mdia-logo', name: 'Logo animado', category: 'Motion Design IA', baseValue: 300, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mdia-reel', name: 'Reel motion design', category: 'Motion Design IA', baseValue: 350, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mdia-ad', name: 'Motion para anúncio', category: 'Motion Design IA', baseValue: 400, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'mdia-vinheta', name: 'Vinheta', category: 'Motion Design IA', baseValue: 300, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mdia-social', name: 'Motion para social media', category: 'Motion Design IA', baseValue: 255, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'mdia-loop', name: 'Loop animado', category: 'Motion Design IA', baseValue: 200, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'mdia-cine', name: 'Motion cinematográfico', category: 'Motion Design IA', baseValue: 900, estimatedHours: 15, estimatedMinutes: 0, suggestedComplexity: 'Premium' },

  // SITES ESTÁTICOS (HTML, CSS, JS PUROS)
  { id: 'se-lp-conversao', name: 'Landing Page de Alta Conversão', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 1200, estimatedHours: 12, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'se-inst-3', name: 'Site Institucional (Até 3 pág.)', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 1600, estimatedHours: 18, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'se-inst-5', name: 'Site Institucional Premium (Até 5 pág.)', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 2400, estimatedHours: 26, estimatedMinutes: 0, suggestedComplexity: 'Alta' },
  { id: 'se-lead-squeeze', name: 'Página de Captura / Squeeze Page', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 600, estimatedHours: 6, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'se-thank-you', name: 'Página de Obrigado / Redirecionamento', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 250, estimatedHours: 2, estimatedMinutes: 30, suggestedComplexity: 'Simples' },
  { id: 'se-portfolio', name: 'Portfólio Profissional Completo', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 800, estimatedHours: 10, estimatedMinutes: 0, suggestedComplexity: 'Média' },
  { id: 'se-bio-links', name: 'Multilinks / Link na Bio de Alta Conversão', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 180, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Simples' },
  { id: 'se-manutencao', name: 'Otimização de Performance e SEO', category: 'Sites Estáticos (HTML/CSS/JS)', baseValue: 350, estimatedHours: 4, estimatedMinutes: 0, suggestedComplexity: 'Média' },

  // CRIAÇÃO DE SITES (MODULAR)
  { id: 'se-base-lp', name: 'Estrutura Base (Landing Page)', category: 'Criação de Sites (Modular)', baseValue: 400, estimatedHours: 5, estimatedMinutes: 0, suggestedComplexity: 'Média', description: 'Design, logo, texto, cores e domínio.' },
  { id: 'se-integ-wa', name: 'Integração WhatsApp', category: 'Criação de Sites (Modular)', baseValue: 150, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Simples', description: 'Criação de links inteligentes e mensagens pré-definidas.' },
  { id: 'se-integ-sheet', name: 'Integração Planilha (Google Sheets)', category: 'Criação de Sites (Modular)', baseValue: 225, estimatedHours: 3, estimatedMinutes: 0, suggestedComplexity: 'Média', description: 'Configuração para captura de leads/pedidos.' },
  { id: 'se-form-contato', name: 'Formulário de Contato/Orçamento', category: 'Criação de Sites (Modular)', baseValue: 150, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Simples', description: 'Estrutura e teste de envio.' },
  { id: 'se-google-maps', name: 'Google Maps / Endereço', category: 'Criação de Sites (Modular)', baseValue: 75, estimatedHours: 1, estimatedMinutes: 0, suggestedComplexity: 'Simples', description: 'Integração estratégica para SEO local.' },
  { id: 'se-config-hosp', name: 'Configuração de Hospedagem', category: 'Criação de Sites (Modular)', baseValue: 150, estimatedHours: 2, estimatedMinutes: 0, suggestedComplexity: 'Média', description: 'Seu tempo para configurar servidor/SSL.' },
];

export const IA_MOTION_TOOLS: IAMotionTool[] = [
  {
    id: 'seedance-15s-720p',
    name: 'Seedance 2.0 (720p)',
    resolution: '720p',
    tokens: 4536,
    features: ['Motion Cinematográfico', 'Qualidade Premium', 'Visual Sofisticado'],
    multiplier: 'Premium',
    description: 'Ideal para anúncios e campanhas premium que exigem alto impacto visual.'
  },
  {
    id: 'seedance-15s-1080p',
    name: 'Seedance 2.0 (1080p)',
    resolution: '1080p',
    tokens: 10206,
    features: ['Full HD', 'Ultra Detalhado', 'Campanhas de Elite'],
    multiplier: 'Premium',
    description: 'O ápice da qualidade visual em motion IA para projetos de grande escala.'
  },
  {
    id: 'kling-3-1080p',
    name: 'Kling Video 3.0',
    resolution: '1080p',
    tokens: 2520,
    features: ['Melhor Custo-Benefício', 'Geração Rápida', 'Ideal para Locais'],
    multiplier: 'Média',
    description: 'Ótimo para volume de conteúdo mantendo uma pós-produção profissional.'
  },
  {
    id: 'kling-omni',
    name: 'Kling Omni',
    resolution: '1080p',
    tokens: 4200,
    features: ['Controle Superior', 'Motion Elaborado', 'Qualidade Alta'],
    multiplier: 'Alta',
    description: 'Ideal para motion comercial que exige movimentos precisos e realistas.'
  }
];

export const IA_TOKEN_PACKAGES: IATokenPackage[] = [
  { id: 'package-1', name: '5.500 Tokens', tokens: 5500, priceUSD: 10 },
  { id: 'package-2', name: '15.000 Tokens', tokens: 15000, priceUSD: 25 },
  { id: 'package-3', name: '35.000 Tokens', tokens: 35000, priceUSD: 50 },
  { id: 'package-4', name: '165.000 Tokens', tokens: 165000, priceUSD: 200 },
];

export const CATEGORIES = Array.from(new Set(SERVICES.map(s => s.category)));

export const CLIENT_MULTIPLIERS: Record<ClientType, number> = {
  'Pequeno Negócio Local': 0.85,
  'Empresa Média': 1.3,
  'Empresa Grande': 2.5,
  'Cliente Premium': 4.0,
};

export const DELIVERY_MULTIPLIERS: Record<DeliveryType, number> = {
  'Digital': 1.0,
  'Impresso': 1.15, // Adjusted to 15% for Saquarema (print files need more prep)
};

export const COMPLEXITY_MULTIPLIERS: Record<ComplexityLevel, number> = {
  'Simples': 1.0,
  'Média': 1.4,
  'Alta': 1.8,
  'Premium': 3.0,
};

export const URGENCY_MULTIPLIERS: Record<UrgencyLevel, number> = {
  'Normal': 1.0,
  '24h': 1.5,
  'Mesmo dia': 2.0,
};

export const TOOLS: Tool[] = [
  { id: 'canva', name: 'Canva Pro', monthlyCost: 35, icon: 'Layout', category: 'Design' },
  { id: 'photoshop', name: 'Adobe Photoshop', monthlyCost: 65, icon: 'Image', category: 'Design' },
  { id: 'illustrator', name: 'Adobe Illustrator', monthlyCost: 65, icon: 'PenTool', category: 'Design' },
  { id: 'figma', name: 'Figma', monthlyCost: 80, icon: 'Figma', category: 'Design' },
  
  { id: 'chatgpt', name: 'ChatGPT / IA', monthlyCost: 108, icon: 'MessageSquare', category: 'IA' },
  { id: 'leonardo', name: 'Leonardo AI', monthlyCost: 110, icon: 'Zap', category: 'IA' },
  { id: 'kling', name: 'Kling Video', monthlyCost: 150, icon: 'Video', category: 'IA' },
  
  { id: 'capcut', name: 'CapCut Pro', monthlyCost: 65, icon: 'Film', category: 'Vídeo' },
];

export const DEFAULT_HOURLY_RATE = 35;
export const OPERATIONAL_FEE_PERCENT = 0.08; 
export const PROFIT_MARGIN_PERCENT = 0.15; 
export const MONTHLY_WORKING_HOURS = 160;
export const AVG_PROJECTS_PER_MONTH = 40; 
