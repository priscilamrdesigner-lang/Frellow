export type ServiceType = 
  | 'Post p/ Instagram'
  | 'Carrossel'
  | 'Story'
  | 'Gestão de Redes Sociais'
  | 'Banner'
  | 'Flyer'
  | 'Cartão de Visita'
  | 'Cardápio'
  | 'Logo Simples'
  | 'Thumbnail'
  | 'Vídeo Curto'
  | 'Social Media Mensal'
  | 'Motion Design IA'
  | 'Landing Page de Alta Conversão'
  | 'Site Institucional'
  | 'Sites Estáticos (HTML/CSS/JS)'
  | 'Outro';

export interface ServiceDefinition {
  id: string;
  name: string;
  category: string;
  baseValue: number;
  estimatedHours: number;
  estimatedMinutes: number;
  suggestedComplexity: ComplexityLevel;
  isFixedPrice?: boolean;
  description?: string;
}

export interface SelectedService extends ServiceDefinition {
  customValue?: number;
  customHours?: number;
  customMinutes?: number;
}

export type ClientType = 'Pequeno Negócio Local' | 'Empresa Média' | 'Empresa Grande' | 'Cliente Premium';
export type DeliveryType = 'Digital' | 'Impresso';
export type ComplexityLevel = 'Simples' | 'Média' | 'Alta' | 'Premium';
export type UrgencyLevel = 'Normal' | '24h' | 'Mesmo dia';

export interface IAMotionTool {
  id: string;
  name: string;
  resolution: string;
  tokens: number;
  features: string[];
  multiplier: ComplexityLevel;
  description: string;
}

export interface IATokenPackage {
  id: string;
  name: string;
  tokens: number;
  priceUSD: number;
}

export interface IAMotionConfig {
  toolId: string;
  duration: number; // in seconds
  resolution: '720p' | '1080p';
  generations: number;
  isCustomDuration: boolean;
}

export interface Tool {
  id: string;
  name: string;
  monthlyCost: number;
  icon?: string;
  category: 'Design' | 'IA' | 'Vídeo';
}

export interface BudgetResult {
  min: number;
  ideal: number;
  premium: number;
  suggested: number;
  baseLabor: number;
  toolCost: number;
  operationalCost: number;
  profitMargin: number;
}

export interface HistoryItem {
  id: string;
  date: string;
  clientName: string;
  services: string[];
  finalValue: number;
  isMotion?: boolean;
}

export interface MotionIADetails {
  motionType: string;
  formats: string[];
  tools: string[];
  adjustments: number;
  credits: number;
  hourlyHours: number;
  additionalServices: string[];
  clientType: 'Pequeno negócio local' | 'Cliente médio' | 'Empresa premium';
  duration: number;
  notes: string;
  deadline: string;
}

