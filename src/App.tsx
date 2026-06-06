import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  History as HistoryIcon, 
  Plus, 
  Settings, 
  Copy, 
  Share2, 
  FileText, 
  CheckCircle2,
  Trash2,
  Clock,
  Briefcase,
  Layers,
  Zap,
  MoreVertical,
  Film,
  Image,
  MessageSquare,
  PenTool,
  Layout,
  Video,
  Framer,
  Sparkles,
  Upload,
  Camera,
  User,
  MapPin,
  Phone,
  RefreshCw,
  X
} from 'lucide-react';
import { 
  SERVICES, 
  CATEGORIES,
  CLIENT_MULTIPLIERS, 
  DELIVERY_MULTIPLIERS, 
  COMPLEXITY_MULTIPLIERS, 
  URGENCY_MULTIPLIERS, 
  TOOLS, 
  IA_MOTION_TOOLS,
  IA_TOKEN_PACKAGES,
  DEFAULT_HOURLY_RATE,
  AVG_PROJECTS_PER_MONTH 
} from './constants';
import { 
  ClientType, 
  ComplexityLevel, 
  DeliveryType, 
  HistoryItem, 
  SelectedService, 
  Tool, 
  UrgencyLevel,
  IAMotionConfig,
  IAMotionTool,
  IATokenPackage
} from './types';
import { calculateBudget } from './lib/calculations';
import { cn, formatCurrency } from './lib/utils';
import CommercialProposal from './components/CommercialProposal';

export default function App() {
  const [view, setView] = useState<'calculator' | 'motion_ia' | 'history'>('calculator');
  const [clientName, setClientName] = useState('');
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);

  // Personalization & Branding States
  const [customLogo, setCustomLogo] = useState<string | null>(null);
  const [brandName, setBrandName] = useState<string>('Frellow');
  const [brandSubtitle, setBrandSubtitle] = useState<string>('freelance designer e estrategista');
  const [designerName, setDesignerName] = useState<string>('Priscila Martin');
  const [brandLocation, setBrandLocation] = useState<string>('Saquarema, RJ');
  const [instagram, setInstagram] = useState<string>('@priscila.mdesigner');
  const [phone, setPhone] = useState<string>('(22) 99211-9137');
  const [whatsappNumber, setWhatsappNumber] = useState<string>('5522992119137');
  const [showBrandingModal, setShowBrandingModal] = useState(false);
  const [clientType, setClientType] = useState<ClientType>('Pequeno Negócio Local');
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('Digital');
  const [complexity, setComplexity] = useState<ComplexityLevel>('Média');
  const [urgency, setUrgency] = useState<UrgencyLevel>('Normal');
  const [hourlyRate, setHourlyRate] = useState(DEFAULT_HOURLY_RATE);
  const [selectedTools, setSelectedTools] = useState<Tool[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Social Media');
  const [showProposal, setShowProposal] = useState(false);

  // IA Motion State (General Calculator)
  const [activeIatoolId, setActiveIatoolId] = useState<string | null>(null);
  const [iaConfig, setIaConfig] = useState<IAMotionConfig>({
    toolId: '',
    duration: 15,
    resolution: '1080p',
    generations: 1,
    isCustomDuration: false
  });
  const [dollarRate, setDollarRate] = useState(5.50);
  const [selectedIAPackage, setSelectedIAPackage] = useState<IATokenPackage>(IA_TOKEN_PACKAGES[1]);
  const [customTokenPriceUSD, setCustomTokenPriceUSD] = useState(25);
  const [customTokenAmount, setCustomTokenAmount] = useState(15000);

  const iaTokenCostBRL = (customTokenPriceUSD * dollarRate) / customTokenAmount;
  const activeIAMotionTool = IA_MOTION_TOOLS.find(t => t.id === activeIatoolId) || null;

  // Dedicated Motion Design IA States (New Tab Card)
  const [motionType, setMotionType] = useState<string>('Reel motion design');
  const [motionFormats, setMotionFormats] = useState<string[]>(['Vertical 9:16']);
  const [motionTools, setMotionTools] = useState<string[]>(['Flow / Veo', 'CapCut']);
  const [motionAdjustments, setMotionAdjustments] = useState<number>(5);
  const [motionHours, setMotionHours] = useState<number>(2);
  const [motionClientType, setMotionClientType] = useState<'Pequeno negócio local' | 'Cliente médio' | 'Empresa premium'>('Cliente médio');
  const [motionAdditionalServices, setMotionAdditionalServices] = useState<string[]>([]);
  const [motionDuration, setMotionDuration] = useState<number>(10);
  const [motionNotes, setMotionNotes] = useState<string>('');
  const [motionDeadline, setMotionDeadline] = useState<string>('5 dias úteis');
  const [flowPackageIndex, setFlowPackageIndex] = useState<number>(1); // Default index 1: 5.000 credits package

  // Dedicated Constants for Motion Design Tab
  const FLOW_PACKAGES = [
    { name: '2.500 créditos', credits: 2500, price: 120.90, desc: 'R$ 120,90 (R$0,04836/crédito)' },
    { name: '5.000 créditos', credits: 5000, price: 244.90, desc: 'R$ 244,90 (R$0,04898/crédito)' },
    { name: '20.000 créditos', credits: 20000, price: 969.90, desc: 'R$ 969,90 (R$0,048495/crédito)' },
  ];

  const MOTION_CLIENT_MULTIPLIERS = {
    'Pequeno negócio local': 0.85,
    'Cliente médio': 1.30,
    'Empresa premium': 2.50
  };

  const MOTION_TOOL_COSTS: Record<string, number> = {
    'Flow / Veo': 0, // Cover with credit package
    'CapCut': 65 / 40,
    'Photoshop': 65 / 40,
    'Illustrator': 65 / 40,
    'Canva': 35 / 40,
    'ChatGPT': 108 / 40,
  };

  const MOTION_ADDITIONAL_SERVICES_PRESETS: Record<string, { price: number; hours: number }> = {
    'Sound design': { price: 100, hours: 2 },
    'Edição no CapCut': { price: 80, hours: 1.5 },
    'Remoção de fundo': { price: 30, hours: 0.5 },
    'Chroma key': { price: 60, hours: 1 },
    'Legendas': { price: 50, hours: 1 },
    'Versão extra': { price: 150, hours: 2.5 },
    'Exportação transparente': { price: 60, hours: 1 },
    'Thumbnail': { price: 50, hours: 1 },
    'Adaptação para reels': { price: 70, hours: 1 },
    'Adaptação para story': { price: 50, hours: 1 }
  };

  // Motion Math calculations
  const baseCredits = Math.round((motionDuration / 10) * 30);
  const totalCredits = baseCredits + (motionAdjustments * 40);
  const activePackage = FLOW_PACKAGES[flowPackageIndex] || FLOW_PACKAGES[1];
  const costPerCredit = activePackage.price / activePackage.credits;
  const creditsCostBRL = totalCredits * costPerCredit;
  const motionToolsCost = motionTools.reduce((acc, t) => acc + (MOTION_TOOL_COSTS[t] || 0), 0);
  
  // Operational Cost (credits, tools, 8% standard buffer)
  const baseOperationalCost = creditsCostBRL + motionToolsCost;
  const motionOperationalFee = baseOperationalCost * 0.08;
  const totalMotionOperational = baseOperationalCost + motionOperationalFee;

  // Labor Cost (creation hours + additional selected services presets)
  const creationLabor = motionHours * hourlyRate;
  const additionalLabor = motionAdditionalServices.reduce((acc, s) => acc + (MOTION_ADDITIONAL_SERVICES_PRESETS[s]?.price || 0), 0);
  const totalMotionLabor = creationLabor + additionalLabor;

  // Suggested values
  const totalMotionBase = totalMotionLabor + totalMotionOperational;
  const motionMultiplier = MOTION_CLIENT_MULTIPLIERS[motionClientType] || 1.30;
  const motionSuggestedValue = totalMotionBase * motionMultiplier;

  const motionResult = {
    suggested: motionSuggestedValue,
    ideal: motionSuggestedValue * 1.15,
    min: motionSuggestedValue * 0.85,
    premium: motionSuggestedValue * 1.45
  };

  // Load history and branding settings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('budget_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load history', e);
      }
    }

    // Load custom branding settings
    const savedLogo = localStorage.getItem('frellow_custom_logo');
    if (savedLogo) setCustomLogo(savedLogo);
    const savedName = localStorage.getItem('frellow_brand_name');
    if (savedName) setBrandName(savedName);
    const savedSubtitle = localStorage.getItem('frellow_brand_subtitle');
    if (savedSubtitle) setBrandSubtitle(savedSubtitle);
    const savedDesigner = localStorage.getItem('frellow_designer_name');
    if (savedDesigner) setDesignerName(savedDesigner);
    const savedLocation = localStorage.getItem('frellow_brand_location');
    if (savedLocation) setBrandLocation(savedLocation);
    const savedInstagram = localStorage.getItem('frellow_instagram');
    if (savedInstagram) setInstagram(savedInstagram);
    const savedPhone = localStorage.getItem('frellow_phone');
    if (savedPhone) setPhone(savedPhone);
    const savedWhatsapp = localStorage.getItem('frellow_whatsapp');
    if (savedWhatsapp) setWhatsappNumber(savedWhatsapp);
  }, []);

  const saveToHistory = (finalValue: number, customServicesList?: string[], isMotion?: boolean) => {
    const newItem: HistoryItem = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString('pt-BR'),
      clientName: clientName || 'Cliente sem nome',
      services: customServicesList || selectedServices.map(s => s.name),
      finalValue,
      isMotion
    };
    const updated = [newItem, ...history];
    setHistory(updated);
    localStorage.setItem('budget_history', JSON.stringify(updated));
    triggerToast('Orçamento salvo no histórico!');
  };

  const deleteFromHistory = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    localStorage.setItem('budget_history', JSON.stringify(updated));
  };

  const currentResult = calculateBudget(
    hourlyRate,
    selectedServices,
    selectedTools,
    clientType,
    deliveryType,
    complexity,
    urgency,
    (activeIatoolId ? iaConfig : null),
    activeIAMotionTool,
    iaTokenCostBRL
  );

  const toggleService = (service: SelectedService) => {
    setSelectedServices(prev => 
      prev.find(s => s.id === service.id)
        ? prev.filter(s => s.id !== service.id)
        : [...prev, { ...service }]
    );
  };

  const updateServiceValue = (id: string, value: number) => {
    setSelectedServices(prev => prev.map(s => s.id === id ? { ...s, customValue: value } : s));
  };

  const updateServiceTime = (id: string, h: number, m: number) => {
    setSelectedServices(prev => prev.map(s => s.id === id ? { ...s, customHours: h, customMinutes: m } : s));
  };

  const toggleTool = (tool: Tool) => {
    setSelectedTools(prev => 
      prev.find(t => t.id === tool.id) 
        ? prev.filter(t => t.id !== tool.id)
        : [...prev, tool]
    );
  };

  // Local form state for the branding customize modal
  const [inputBrandName, setInputBrandName] = useState('');
  const [inputBrandSubtitle, setInputBrandSubtitle] = useState('');
  const [inputDesignerName, setInputDesignerName] = useState('');
  const [inputBrandLocation, setInputBrandLocation] = useState('');
  const [inputInstagram, setInputInstagram] = useState('');
  const [inputPhone, setInputPhone] = useState('');
  const [inputWhatsappNumber, setInputWhatsappNumber] = useState('');

  // Sync modal form inputs with actual states when opened
  useEffect(() => {
    if (showBrandingModal) {
      setInputBrandName(brandName);
      setInputBrandSubtitle(brandSubtitle);
      setInputDesignerName(designerName);
      setInputBrandLocation(brandLocation);
      setInputInstagram(instagram);
      setInputPhone(phone);
      setInputWhatsappNumber(whatsappNumber);
    }
  }, [showBrandingModal, brandName, brandSubtitle, designerName, brandLocation, instagram, phone, whatsappNumber]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    let file: File | null = null;
    
    if ('files' in e.target && e.target.files && e.target.files.length > 0) {
      file = e.target.files[0];
    }

    if (file) {
      if (!file.type.startsWith('image/')) {
        triggerToast('Por favor, selecione um arquivo de imagem!');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64 = event.target.result as string;
          setCustomLogo(base64);
          localStorage.setItem('frellow_custom_logo', base64);
          triggerToast('Logotipo atualizado!');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (!file.type.startsWith('image/')) {
         triggerToast('Por favor, selecione uma imagem!');
         return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64 = event.target.result as string;
          setCustomLogo(base64);
          localStorage.setItem('frellow_custom_logo', base64);
          triggerToast('Logotipo atualizado via arraste!');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveBranding = () => {
    setBrandName(inputBrandName);
    setBrandSubtitle(inputBrandSubtitle);
    setDesignerName(inputDesignerName);
    setBrandLocation(inputBrandLocation);
    setInstagram(inputInstagram);
    setPhone(inputPhone);
    setWhatsappNumber(inputWhatsappNumber);

    localStorage.setItem('frellow_brand_name', inputBrandName);
    localStorage.setItem('frellow_brand_subtitle', inputBrandSubtitle);
    localStorage.setItem('frellow_designer_name', inputDesignerName);
    localStorage.setItem('frellow_brand_location', inputBrandLocation);
    localStorage.setItem('frellow_instagram', inputInstagram);
    localStorage.setItem('frellow_phone', inputPhone);
    localStorage.setItem('frellow_whatsapp', inputWhatsappNumber);

    setShowBrandingModal(false);
    triggerToast('Identidade visual atualizada com sucesso!');
  };

  const handleResetBranding = () => {
    if (window.confirm('Tem certeza que deseja restaurar as configurações padrão de Priscila Martin?')) {
      setCustomLogo(null);
      setBrandName('Frellow');
      setBrandSubtitle('freelance designer e estrategista');
      setDesignerName('Priscila Martin');
      setBrandLocation('Saquarema, RJ');
      setInstagram('@priscila.mdesigner');
      setPhone('(22) 99211-9137');
      setWhatsappNumber('5522992119137');

      localStorage.removeItem('frellow_custom_logo');
      localStorage.removeItem('frellow_brand_name');
      localStorage.removeItem('frellow_brand_subtitle');
      localStorage.removeItem('frellow_designer_name');
      localStorage.removeItem('frellow_brand_location');
      localStorage.removeItem('frellow_instagram');
      localStorage.removeItem('frellow_phone');
      localStorage.removeItem('frellow_whatsapp');

      setShowBrandingModal(false);
      triggerToast('Marca restaurada para o padrão!');
    }
  };

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 3000);
  };

  const copyProposal = () => {
    const servicesList = selectedServices.map(s => `• ${s.name}`).join('\n');
    const text = `
*Proposta de Orçamento*
👤 *Cliente:* ${clientName || 'Seu Negócio'}
💰 *Valor Estimado:* ${formatCurrency(currentResult.suggested)}

*Serviços Inclusos:*
${servicesList}

_Este orçamento inclui:_
• Tempo de criação especializado
• Custos operacionais e licenças
• Uso de ferramentas profissionais
• Complexidade: ${complexity}
• Urgência: ${urgency}
• Suporte e revisões técnicas

Aguardo seu retorno! 😊
    `.trim();
    navigator.clipboard.writeText(text);
    triggerToast('Copiado para o WhatsApp!');
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#F5F2EB] font-sans selection:bg-[#A78BFA]/30 overflow-x-hidden">
      
      {/* Proposal Overlay */}
      {showProposal && (
        <CommercialProposal 
          clientName={clientName}
          selectedServices={view === 'motion_ia' ? [] : selectedServices}
          result={view === 'motion_ia' ? {
            suggested: motionResult.suggested,
            ideal: motionResult.ideal,
            min: motionResult.min,
            premium: motionResult.premium,
            operationalCost: totalMotionOperational,
            laborCost: totalMotionLabor,
            toolCost: motionToolsCost
          } as any : currentResult}
          isMotion={view === 'motion_ia'}
          motionDetails={view === 'motion_ia' ? {
            motionType,
            formats: motionFormats,
            tools: motionTools,
            adjustments: motionAdjustments,
            credits: totalCredits,
            hourlyHours: motionHours,
            additionalServices: motionAdditionalServices,
            clientType: motionClientType,
            duration: motionDuration,
            notes: motionNotes,
            deadline: motionDeadline,
            costs: {
              operational: totalMotionOperational,
              labor: totalMotionLabor
            }
          } : undefined}
          onClose={() => setShowProposal(false)}
          triggerToast={triggerToast}
          iaConfig={activeIatoolId ? iaConfig : null}
          activeIAMotionTool={activeIAMotionTool}
          customLogo={customLogo}
          brandName={brandName}
          brandSubtitle={brandSubtitle}
          designerName={designerName}
          brandLocation={brandLocation}
          instagram={instagram}
          phone={phone}
          whatsappNumber={whatsappNumber}
        />
      )}
      
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#A78BFA] text-[#111111] px-6 py-3 rounded-full font-bold shadow-xl shadow-[#A78BFA]/20 flex items-center gap-2"
          >
            <CheckCircle2 size={18} />
            {showToast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Header - Modern Bento Style */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-[24px] bg-[#1A1A1A] border border-[#2A2A2A] shadow-sm">
          <div 
            onClick={() => setShowBrandingModal(true)}
            className="flex items-center gap-4 cursor-pointer group hover:bg-[#222222]/50 p-2 sm:p-2.5 -m-2 sm:-m-2.5 rounded-2xl transition-all"
            title="Clique para personalizar seu logotipo e marca"
          >
            <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#14111E] border border-white/5 overflow-hidden flex items-center justify-center relative shadow-lg shadow-black/40">
              {customLogo ? (
                <img src={customLogo} className="w-full h-full object-contain" alt="Logo" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full p-0.5">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <rect width="96" height="96" x="2" y="2" rx="24" fill="#14111E" stroke="url(#head_border_g)" strokeWidth="2" />
                    <path d="M 26,45 C 26,26 35,26 62,26 C 74,26 74,38 62,38 L 42,38 C 34,38 34,45 34,45 Z" fill="#F3EEFF" />
                    <path d="M 26,59 C 26,52 35,52 54,52 C 60,52 60,60 54,60 L 34,60 C 31,60 26,59 26,59 Z" fill="#A78BFA" />
                    <path d="M 26,73 C 26,66 34,66 34,73 C 34,80 30,81 26,81 Z" fill="#F3EEFF" />
                    <defs>
                      <linearGradient id="head_border_g" x1="0" y1="0" x2="100" y2="100">
                        <stop offset="0%" stopColor="#A78BFA" />
                        <stop offset="100%" stopColor="#4c1d95" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              )}
              {/* Hover Badge */}
              <div className="absolute inset-0 bg-[#A78BFA]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Settings size={18} className="text-[#111111]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="text-2xl font-black tracking-tighter leading-none font-display text-white">{brandName}</h1>
                <span className="text-[8px] bg-[#A78BFA]/10 text-[#A78BFA] px-1.5 py-0.5 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity">CONFIGURAR</span>
              </div>
              <p className="text-[10px] text-[#888888] font-bold uppercase tracking-[0.2em] mt-1 leading-none">{brandSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <nav className="flex bg-[#111111] p-1 rounded-xl border border-[#2A2A2A] flex-wrap gap-1 sm:gap-0">
              <button 
                onClick={() => setView('calculator')}
                className={cn(
                  "px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all",
                  view === 'calculator' ? "bg-[#2A2A2A] text-[#A78BFA]" : "text-[#888888] hover:text-white"
                )}
              >
                Calculadora
              </button>
              <button 
                onClick={() => setView('motion_ia')}
                className={cn(
                  "px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all gap-1.5 flex items-center",
                  view === 'motion_ia' ? "bg-[#2A2A2A] text-[#A78BFA]" : "text-[#888888] hover:text-white"
                )}
              >
                🎬 <span className="hidden xs:inline">Motion IA</span><span className="inline xs:hidden">Motion</span>
              </button>
              <button 
                onClick={() => setView('history')}
                className={cn(
                  "px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all",
                  view === 'history' ? "bg-[#2A2A2A] text-[#A78BFA]" : "text-[#888888] hover:text-white"
                )}
              >
                Histórico
              </button>
            </nav>

            <div className="w-px h-8 bg-[#2A2A2A] hidden sm:block"></div>

            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[10px] text-[#888888] font-bold uppercase tracking-wider">Valor Hora</span>
              <div className="flex items-center gap-2 justify-end">
                <span className="font-bold text-sm tracking-tight">{formatCurrency(hourlyRate)}</span>
                <button 
                  onClick={() => {
                    const val = prompt('Novo valor da hora (R$):', hourlyRate.toString());
                    if (val && !isNaN(Number(val))) setHourlyRate(Number(val));
                  }}
                  className="p-1.5 hover:bg-[#2A2A2A] rounded-lg text-[#A78BFA] transition-colors"
                >
                  <Settings size={14} />
                </button>
              </div>
            </div>
          </div>
        </header>

        {view === 'calculator' ? (
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
            
            {/* Column 1: Configuration (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <section className="flex-1 bg-[#1A1A1A] border border-[#2A2A2A] rounded-[32px] p-6 lg:p-8 space-y-6 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#A78BFA]">Catálogo de Serviços</h2>
                  <Layers size={16} className="text-[#A78BFA] opacity-50" />
                </div>

                <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="space-y-2">
                    <label className="text-[10px] text-[#888888] font-bold uppercase tracking-widest px-1">Cliente / Empresa</label>
                    <input 
                      type="text" 
                      placeholder="Identificação do cliente"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#A78BFA] transition-all placeholder:text-[#333]"
                    />
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-[10px] text-[#888888] font-bold uppercase tracking-widest px-1">Categorias</label>
                    <div className="space-y-2">
                      {CATEGORIES.map(category => (
                        <div key={category} className="space-y-1">
                          <button 
                            onClick={() => setExpandedCategory(expandedCategory === category ? null : category)}
                            className="w-full flex items-center justify-between p-3 bg-[#111111] border border-[#2A2A2A] rounded-xl hover:border-[#333] transition-all group"
                          >
                            <span className={cn("text-xs font-black uppercase tracking-wider transition-colors", expandedCategory === category ? "text-[#A78BFA]" : "text-[#888888]")}>{category}</span>
                            <Plus size={12} className={cn("transition-transform duration-300", expandedCategory === category ? "rotate-45 text-[#A78BFA]" : "text-[#888888]")} />
                          </button>
                          
                          <AnimatePresence>
                            {expandedCategory === category && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden space-y-1 pl-2"
                              >
                                {SERVICES.filter(s => s.category === category).map(service => {
                                  const isSelected = selectedServices.find(s => s.id === service.id);
                                  return (
                                    <button 
                                      key={service.id}
                                      onClick={() => toggleService(service)}
                                      className={cn(
                                        "w-full text-left p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between group",
                                        isSelected 
                                          ? "bg-[#A78BFA]/5 border-[#A78BFA]/40 text-[#A78BFA]" 
                                          : "bg-transparent border-transparent text-[#666] hover:bg-[#1A1A1A] hover:text-[#888]"
                                      )}
                                    >
                                      <div className="flex flex-col gap-0.5">
                                        <span className={cn("transition-colors", isSelected ? "text-[#A78BFA]" : "text-white")}>{service.name}</span>
                                        {service.description && (
                                          <span className="text-[10px] text-[#888888] font-medium leading-relaxed max-w-[90%] block mt-0.5">{service.description}</span>
                                        )}
                                        <span className="text-[9px] opacity-65 font-medium mt-1 block">Est. {service.estimatedHours}h {service.estimatedMinutes}m • {formatCurrency(service.baseValue)}</span>
                                      </div>
                                      <div className={cn(
                                        "w-5 h-5 rounded-lg flex items-center justify-center transition-all",
                                        isSelected ? "bg-[#A78BFA] text-[#111111]" : "bg-[#2A2A2A] text-[#888888] opacity-0 group-hover:opacity-100"
                                      )}>
                                        <Plus size={12} className={cn(isSelected && "rotate-45")} />
                                      </div>
                                    </button>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </div>






                  <div className="space-y-4 pt-4 border-t border-[#2A2A2A]">
                    <div className="space-y-3">
                      <label className="text-[10px] text-[#888888] font-bold uppercase tracking-widest px-1">Tipo de Cliente</label>
                      <div className="flex flex-wrap gap-2">
                        {(Object.keys(CLIENT_MULTIPLIERS) as ClientType[]).map(type => (
                          <button 
                            key={type}
                            onClick={() => setClientType(type)}
                            className={cn(
                              "px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all border",
                              clientType === type 
                                ? "bg-[#A78BFA]/10 border-[#A78BFA] text-[#A78BFA] shadow-[0_0_8px_rgba(167,139,250,0.2)]" 
                                : "bg-[#111111] border-[#2A2A2A] text-[#888888] hover:border-[#333]"
                            )}
                          >
                            {type.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] text-[#888888] font-bold uppercase tracking-widest px-1">Urgência</label>
                      <div className="flex flex-wrap gap-2">
                        {(Object.keys(URGENCY_MULTIPLIERS) as UrgencyLevel[]).map(u => (
                          <button 
                            key={u}
                            onClick={() => setUrgency(u)}
                            className={cn(
                              "px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all border",
                              urgency === u ? "bg-[#A78BFA]/10 border-[#A78BFA] text-[#A78BFA]" : "bg-[#111111] border-[#2A2A2A] text-[#888888]"
                            )}
                          >
                            {u}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Column 2: Analysis & Tools (8 cols) */}
            <div className="lg:col-span-8 grid grid-rows-12 gap-6">
              
              {/* Row 1: Tools & Analysis (4 row span) */}
              <div className="row-span-1 lg:row-span-4 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Tools Section - Categorized and SaaS Style */}
                <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-[32px] p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#A78BFA]">Arsenal de Ferramentas</h3>
                    <Briefcase size={16} className="text-[#A78BFA] opacity-50" />
                  </div>

                  <div className="space-y-6">
                    {(['Design', 'IA', 'Vídeo'] as const).map(cat => (
                      <div key={cat} className="space-y-3">
                        <div className="flex items-center gap-2 px-1">
                          {cat === 'Design' && <PenTool size={12} className="text-[#666]" />}
                          {cat === 'IA' && <Sparkles size={12} className="text-[#666]" />}
                          {cat === 'Vídeo' && <Film size={12} className="text-[#666]" />}
                          <span className="text-[9px] font-black uppercase tracking-widest text-[#666]">{cat}</span>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-2">
                          {TOOLS.filter(t => t.category === cat).map(tool => {
                            const isSelected = selectedTools.find(st => st.id === tool.id);
                            return (
                              <button 
                                key={tool.id}
                                onClick={() => toggleTool(tool)}
                                className={cn(
                                  "flex items-center justify-between p-3 rounded-2xl border transition-all group relative overflow-hidden",
                                  isSelected 
                                    ? "bg-[#A78BFA]/5 border-[#A78BFA]/40 text-[#A78BFA]" 
                                    : "bg-[#111111] border-[#252525] text-[#888888] hover:border-[#333]"
                                )}
                              >
                                <div className="flex items-center gap-3 relative z-10">
                                  <div className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                                    isSelected ? "bg-[#A78BFA] text-[#111111]" : "bg-[#1A1A1A] text-[#444]"
                                  )}>
                                    {tool.id === 'canva' && <Layout size={14} />}
                                    {tool.id === 'photoshop' && <Image size={14} />}
                                    {tool.id === 'illustrator' && <PenTool size={14} />}
                                    {tool.id === 'figma' && <Framer size={14} />}
                                    {tool.id === 'chatgpt' && <MessageSquare size={14} />}
                                    {tool.id === 'leonardo' && <Zap size={14} />}
                                    {tool.id === 'kling' && <Video size={14} />}
                                    {tool.id === 'capcut' && <Film size={14} />}
                                  </div>
                                  <div className="flex flex-col text-left">
                                    <span className="text-[11px] font-bold tracking-tight">{tool.name}</span>
                                    <span className="text-[8px] opacity-40 font-bold uppercase tracking-widest">R$ {(tool.monthlyCost / AVG_PROJECTS_PER_MONTH).toFixed(2)} / PROJ</span>
                                  </div>
                                </div>
                                <CheckCircle2 size={14} className={cn("transition-all relative z-10", isSelected ? "opacity-100 scale-100" : "opacity-0 scale-50")} />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2 bg-[#1A1A1A] border border-[#2A2A2A] rounded-[32px] p-6 flex flex-col overflow-hidden">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-bold tracking-tight text-[#F5F2EB]">Motion IA: Seleção de Ferramenta</h3>
                    <div className="flex items-center gap-2">
                      <Zap size={14} className="text-[#A78BFA]" />
                      <span className="text-[10px] text-[#888888] font-bold uppercase tracking-widest">Leonardo AI Engine</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {IA_MOTION_TOOLS.map(tool => (
                      <button 
                        key={tool.id}
                        onClick={() => setActiveIatoolId(activeIatoolId === tool.id ? null : tool.id)}
                        className={cn(
                          "text-left p-5 rounded-[24px] border transition-all group relative overflow-hidden",
                          activeIatoolId === tool.id 
                            ? "bg-[#A78BFA]/10 border-[#A78BFA] shadow-[0_0_20px_rgba(167,139,250,0.1)]" 
                            : "bg-[#111111] border-[#2A2A2A] hover:border-[#333]"
                        )}
                      >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                          <Zap size={40} />
                        </div>
                        <div className="relative z-10 space-y-3">
                          <div className="flex justify-between items-start">
                             <h4 className={cn("text-sm font-black uppercase tracking-tight", activeIatoolId === tool.id ? "text-[#A78BFA]" : "text-white")}>{tool.name}</h4>
                             <div className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-white/5 text-white/40">{tool.resolution}</div>
                          </div>
                          <p className="text-[10px] text-[#666] leading-relaxed line-clamp-2">{tool.description}</p>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xs font-mono font-bold text-white">{tool.tokens.toLocaleString()}</span>
                            <span className="text-[8px] font-bold uppercase text-[#444]">tokens</span>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-1 opacity-60">
                            {tool.features.map(f => (
                              <span key={f} className="px-1.5 py-0.5 rounded-sm bg-white/5 text-[7px] font-bold uppercase tracking-widest text-[#888]">{f}</span>
                            ))}
                          </div>
                        </div>
                        {activeIatoolId === tool.id && (
                          <div className="absolute top-3 right-3">
                            <CheckCircle2 size={16} className="text-[#A78BFA]" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>

                  {activeIAMotionTool && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-6 space-y-6"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-[#A78BFA]">Ajustes de Geração</h4>
                        <div className="flex items-center gap-2">
                          <Clock size={12} className="text-[#666]" />
                          <span className="text-[10px] font-bold text-[#666] uppercase">Custo Operacional: R$ {(activeIAMotionTool.tokens * (iaConfig.duration / 15) * iaConfig.generations * iaTokenCostBRL).toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-4">
                          <label className="text-[10px] text-[#666] font-bold uppercase tracking-widest">Duração do Vídeo</label>
                          <div className="grid grid-cols-2 gap-2">
                            {[5, 10, 15, 30].map(s => (
                              <button 
                                key={s}
                                onClick={() => setIaConfig({...iaConfig, duration: s, isCustomDuration: false})}
                                className={cn(
                                  "py-2 rounded-xl text-xs font-bold border transition-all",
                                  iaConfig.duration === s && !iaConfig.isCustomDuration ? "bg-[#A78BFA] text-[#111111] border-[#A78BFA]" : "bg-[#1A1A1A] border-[#2A2A2A] text-[#666]"
                                )}
                              >
                                {s}s
                              </button>
                            ))}
                          </div>
                          <div className="relative">
                            <input 
                              type="number" 
                              placeholder="Personalizado (s)"
                              className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#A78BFA]"
                              onChange={(e) => setIaConfig({...iaConfig, duration: Number(e.target.value), isCustomDuration: true})}
                            />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] text-[#666] font-bold uppercase tracking-widest">Gerações / Tentativas</label>
                          <div className="flex items-center gap-4 bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-2 px-4">
                            <button 
                              onClick={() => setIaConfig({...iaConfig, generations: Math.max(1, iaConfig.generations - 1)})}
                              className="w-8 h-8 rounded-lg bg-[#222] flex items-center justify-center hover:bg-[#333] transition-all"
                            >-</button>
                            <span className="flex-1 text-center font-mono font-bold text-lg">{iaConfig.generations}</span>
                            <button 
                              onClick={() => setIaConfig({...iaConfig, generations: iaConfig.generations + 1})}
                              className="w-8 h-8 rounded-lg bg-[#222] flex items-center justify-center hover:bg-[#333] transition-all"
                            >+</button>
                          </div>
                          <p className="text-[9px] text-[#444] leading-tight">Quantas renderizações de IA foram necessárias para chegar no resultado final.</p>
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] text-[#666] font-bold uppercase tracking-widest">Resolução Nativa</label>
                          <div className="space-y-2">
                            {['720p', '1080p'].map(res => (
                              <button 
                                key={res}
                                onClick={() => setIaConfig({...iaConfig, resolution: res as any})}
                                className={cn(
                                  "w-full py-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2",
                                  iaConfig.resolution === res ? "bg-[#A78BFA]/10 border-[#A78BFA] text-[#A78BFA]" : "bg-[#1A1A1A] border-[#2A2A2A] text-[#666]"
                                )}
                              >
                                {res}
                                {iaConfig.resolution === res && <CheckCircle2 size={12} />}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div className="w-full h-px bg-[#2A2A2A] my-8"></div>

                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold tracking-tight text-[#F5F2EB]">Serviços Selecionados ({selectedServices.length})</h3>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] text-[#888888] font-bold uppercase tracking-widest">Complexidade Geral</span>
                       <select 
                        value={complexity}
                        onChange={(e) => setComplexity(e.target.value as ComplexityLevel)}
                        className="bg-[#111111] border border-[#2A2A2A] rounded-lg px-2 py-1 text-[10px] font-bold text-[#A78BFA] focus:outline-none"
                      >
                        {(Object.keys(COMPLEXITY_MULTIPLIERS) as ComplexityLevel[]).map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar min-h-[150px]">
                    {selectedServices.length > 0 ? (
                      selectedServices.map(service => (
                        <div key={service.id} className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-white">{service.name}</span>
                            <button onClick={() => toggleService(service)} className="text-[#333] hover:text-red-400 transition-colors">
                              <Trash2 size={12} />
                            </button>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-[9px] text-[#666] font-bold uppercase">Valor Base (R$)</label>
                              <input 
                                type="number"
                                value={service.customValue ?? service.baseValue}
                                onChange={(e) => updateServiceValue(service.id, Number(e.target.value))}
                                className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg px-2 py-1.5 text-xs font-mono focus:outline-none focus:border-[#A78BFA]"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] text-[#666] font-bold uppercase">Tempo Est. (H:M)</label>
                              <div className="flex items-center gap-1">
                                <input 
                                  type="number"
                                  value={service.customHours ?? service.estimatedHours}
                                  onChange={(e) => updateServiceTime(service.id, Number(e.target.value), service.customMinutes ?? service.estimatedMinutes)}
                                  className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg px-2 py-1.5 text-xs font-mono focus:outline-none text-center"
                                />
                                <span className="text-[#333]">:</span>
                                <input 
                                  type="number"
                                  value={service.customMinutes ?? service.estimatedMinutes}
                                  onChange={(e) => updateServiceTime(service.id, service.customHours ?? service.estimatedHours, Number(e.target.value))}
                                  className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg px-2 py-1.5 text-xs font-mono focus:outline-none text-center"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center opacity-30 gap-2 border-2 border-dashed border-[#2A2A2A] rounded-2xl py-8">
                        <Plus size={24} />
                        <span className="text-xs font-bold uppercase tracking-widest">Nenhum serviço selecionado</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-[#2A2A2A]">
                    <div>
                      <p className="text-[10px] text-[#888888] font-bold uppercase tracking-widest mb-1">Custo Ferramentas</p>
                      <p className="text-sm font-mono font-bold tracking-tighter">{formatCurrency(currentResult.toolCost)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-[#888888] font-bold uppercase tracking-widest mb-1">Taxa Operacional</p>
                      <p className="text-sm font-mono font-bold tracking-tighter">{formatCurrency(currentResult.operationalCost)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: Final Result (8 row span) */}
              <div className="row-span-1 lg:row-span-8 bg-[#1A1A1A] border border-[#2A2A2A] rounded-[40px] p-8 lg:p-12 relative overflow-hidden flex flex-col justify-between group/result">
                
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover/result:scale-110 transition-transform duration-1000 rotate-12">
                  <Calculator size={300} strokeWidth={0.5} className="text-[#A78BFA]" />
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative z-10">
                  <div>
                    <p className="text-[10px] text-[#888888] font-black uppercase tracking-[0.3em] mb-4">Sugestão de Orçamento</p>
                    <motion.div 
                      key={currentResult.suggested}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-baseline gap-4"
                    >
                      <span className="text-3xl font-normal text-[#888888] tracking-tighter">R$</span>
                      <h2 className="text-7xl sm:text-8xl lg:text-[100px] font-black tracking-[-0.06em] leading-[0.8] text-[#F5F2EB]">
                        {currentResult.suggested.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                        <span className="text-2xl font-black align-top ml-1 text-[#A78BFA]">,{(currentResult.suggested % 1).toFixed(2).split('.')[1]}</span>
                      </h2>
                    </motion.div>
                  </div>

                  <div className="flex flex-col items-end gap-6 pt-2">
                    <div className="text-right">
                      <p className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest mb-1">Valor Ideal</p>
                      <p className="text-2xl font-black tracking-tighter text-[#A78BFA]">{formatCurrency(currentResult.ideal)}</p>
                    </div>
                    <div className="flex gap-8">
                      <div className="text-right">
                        <p className="text-[10px] text-[#888888] font-bold uppercase tracking-widest">Mínimo</p>
                        <p className="text-sm font-bold opacity-60">{formatCurrency(currentResult.min)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-[#888888] font-bold uppercase tracking-widest mb-1">Premium</p>
                        <p className="text-sm font-bold opacity-60">{formatCurrency(currentResult.premium)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full h-px bg-[#2A2A2A] my-6 relative z-10"></div>
                
                {activeIatoolId && (
                  <div className="flex items-center gap-4 p-4 bg-[#A78BFA]/5 border border-[#A78BFA]/10 rounded-2xl mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-[#A78BFA] flex items-center justify-center text-[#111111]">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-[#A78BFA]">Projeto com Motion IA Ativado</h4>
                      <p className="text-xs text-white/60">Motor: <span className="font-bold text-white">{activeIAMotionTool?.name}</span> • {activeIAMotionTool?.tokens.toLocaleString()} tokens/v3 • {iaConfig.generations} tentativas</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col md:flex-row justify-between items-end gap-8 relative z-10">
                  <div className="max-w-xl text-left">
                    <p className="text-[10px] text-[#888888] font-bold uppercase tracking-widest mb-3">Detalhamento Automático</p>
                    <p className="text-sm text-[#888888] leading-relaxed font-medium">
                      Este valor contempla estimativa técnica para <span className="text-[#F5F2EB]">{selectedServices.length} serviços</span> selecionados, com diluição automática de ferramentas em volume mensal ({AVG_PROJECTS_PER_MONTH} proj.), multiplicador de complexidade ({COMPLEXITY_MULTIPLIERS[complexity]}x) e margem de segurança. Proposta otimizada para o <span className="text-[#F5F2EB]">mercado local</span>.
                    </p>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={copyProposal}
                      className="p-5 rounded-2xl bg-[#2A2A2A] hover:bg-[#333] transition-all group/btn shadow-lg"
                    >
                      <Share2 size={24} className="group-hover/btn:scale-110 transition-transform" />
                    </button>
                    <button 
                      onClick={() => {
                        saveToHistory(currentResult.suggested);
                        setShowProposal(true);
                      }}
                      className="bg-[#A78BFA] text-[#111111] px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-[#A78BFA]/20"
                    >
                      <span>Gerar Proposta</span>
                      <FileText size={20} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        ) : view === 'motion_ia' ? (
          /* Motion Design IA View - Elegant bento style, 100% customized product card */
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
            {/* Column 1: Configuration (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <section className="bg-[#1A1A1A] p-8 rounded-[32px] border border-[#2A2A2A] shadow-sm flex flex-col gap-6 text-left">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🎬</span>
                    <h2 className="text-xl font-black font-display tracking-tight text-white uppercase">Motion Design IA</h2>
                  </div>
                  <p className="text-sm text-[#888888] font-medium leading-relaxed">Cálculo de custos para vídeos acelerados por inteligência artificial (Flow / Google Veo).</p>
                </div>

                <div className="w-full h-px bg-[#2A2A2A]"></div>

                {/* Cliente / Name field */}
                <div className="space-y-2">
                  <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Nome do Cliente</label>
                  <input 
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Nome do cliente ou projeto..."
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-5 py-4 text-xs font-semibold text-white placeholder-[#555] focus:outline-none focus:border-[#A78BFA]/50 transition-all shadow-inner"
                  />
                </div>

                {/* Tipo de Motion Dropdown */}
                <div className="space-y-2">
                  <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Tipo de Motion</label>
                  <select 
                    value={motionType}
                    onChange={(e) => {
                      const val = e.target.value;
                      setMotionType(val);
                      // Auto adjust estimated hours (optimized for quick AI-driven workflows)
                      const hoursMap: Record<string, number> = {
                        'Motion simples': 1,
                        'Motion premium': 4,
                        'Intro animada': 2,
                        'Logo animado': 2.5,
                        'Reel motion design': 2,
                        'Motion para anúncio': 3,
                        'Vinheta': 1.5,
                        'Motion para social media': 1.5,
                        'Loop animado': 1,
                        'Motion cinematográfico': 6
                      };
                      if (hoursMap[val]) {
                        setMotionHours(hoursMap[val]);
                      }
                    }}
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-5 py-4 text-xs font-semibold text-white focus:outline-none focus:border-[#A78BFA]/50 transition-all"
                  >
                    <option value="Motion simples">Motion simples</option>
                    <option value="Motion premium">Motion premium</option>
                    <option value="Intro animada">Intro animada</option>
                    <option value="Logo animado">Logo animado</option>
                    <option value="Reel motion design">Reel motion design</option>
                    <option value="Motion para anúncio">Motion para anúncio</option>
                    <option value="Vinheta">Vinheta</option>
                    <option value="Motion para social media">Motion para social media</option>
                    <option value="Loop animado">Loop animado</option>
                    <option value="Motion cinematográfico">Motion cinematográfico</option>
                  </select>
                </div>

                {/* Duração do Vídeo Selector */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Duração do Vídeo (Segundos)</label>
                    <span className="text-[9px] font-black text-white/30 tracking-widest uppercase">30 cr p/ 10s</span>
                  </div>
                  <div className="flex items-center gap-4 bg-[#111111] border border-[#2A2A2A] rounded-2xl px-5 py-3.5">
                    <input 
                      type="range"
                      min="5"
                      max="180"
                      step="5"
                      value={motionDuration}
                      onChange={(e) => setMotionDuration(parseInt(e.target.value) || 10)}
                      className="w-full accent-[#A78BFA] cursor-pointer"
                    />
                    <div className="flex items-center gap-1.5 shrink-0 font-mono">
                      <input 
                        type="number"
                        min="1"
                        value={motionDuration}
                        onChange={(e) => setMotionDuration(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-14 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl py-1 px-1.5 text-center text-xs font-bold text-white focus:outline-none focus:border-[#A78BFA]/40"
                      />
                      <span className="text-xs text-white/50 font-bold">s</span>
                    </div>
                  </div>
                </div>

                {/* Formato do vídeo checklists */}
                <div className="space-y-3">
                  <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Formato do Vídeo</label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {[
                      { id: 'Vertical 9:16', label: 'Vertical (9:16) - Reels, Stories' },
                      { id: 'Horizontal 16:9', label: 'Horizontal (16:9) - YouTube, Filmes' },
                      { id: 'Quadrado 1:1', label: 'Quadrado (1:1) - LinkedIn, Post Feed' }
                    ].map((fmt) => (
                      <label key={fmt.id} className="flex items-center gap-3 bg-[#111111] p-4 rounded-2xl border border-[#2A2A2A] cursor-pointer hover:border-[#A78BFA]/30 transition-all">
                        <input 
                          type="checkbox"
                          checked={motionFormats.includes(fmt.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setMotionFormats([...motionFormats, fmt.id]);
                            } else {
                              setMotionFormats(motionFormats.filter(f => f !== fmt.id));
                            }
                          }}
                          className="w-4 h-4 rounded text-[#A78BFA] bg-[#1A1A1A] border-[#2A2A2A] focus:ring-[#A78BFA]"
                        />
                        <span className="text-xs font-semibold text-white/80">{fmt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Ferramentas utilizadas checklists */}
                <div className="space-y-3">
                  <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Ferramentas Utilizadas</label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Flow / Veo', 'CapCut', 'Photoshop', 'Illustrator', 'Canva', 'ChatGPT'].map((tool) => (
                      <label key={tool} className="flex items-center gap-3 bg-[#111111] p-3.5 rounded-2xl border border-[#2A2A2A] cursor-pointer hover:border-[#A78BFA]/30 transition-all">
                        <input 
                          type="checkbox"
                          checked={motionTools.includes(tool)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setMotionTools([...motionTools, tool]);
                            } else {
                              setMotionTools(motionTools.filter(t => t !== tool));
                            }
                          }}
                          className="w-4 h-4 rounded text-[#A78BFA] bg-[#1A1A1A] border-[#2A2A2A] focus:ring-[#A78BFA]"
                        />
                        <span className="text-xs font-semibold text-white/80">{tool}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Quantidade de Ajustes & Pacote Creditos & Horas Est */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Ajustes (Revisões)</label>
                    <input 
                      type="number"
                      min="1"
                      max="30"
                      value={motionAdjustments}
                      onChange={(e) => setMotionAdjustments(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-4 py-3 text-xs font-bold text-white text-center"
                    />
                    <span className="text-[8px] text-[#888888] font-bold block text-center leading-tight">Créditos: {totalCredits}</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Horas de Trabalho</label>
                    <input 
                      type="number"
                      min="1"
                      value={motionHours}
                      onChange={(e) => setMotionHours(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-4 py-3 text-xs font-bold text-white text-center"
                    />
                    <span className="text-[8px] text-[#888888] font-bold block text-center leading-tight">@ R${hourlyRate}/h</span>
                  </div>
                </div>

                {/* Pacotes de Créditos Flow Dropdown */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Pacote de Crédito Flow</label>
                    <span className="text-[9px] font-black text-white/30 tracking-widest uppercase">Referência</span>
                  </div>
                  <select 
                    value={flowPackageIndex}
                    onChange={(e) => setFlowPackageIndex(parseInt(e.target.value))}
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-5 py-4 text-xs font-semibold text-white focus:outline-none focus:border-[#A78BFA]/50 transition-all"
                  >
                    {FLOW_PACKAGES.map((pkg, idx) => (
                      <option key={idx} value={idx}>{pkg.name} - {pkg.desc}</option>
                    ))}
                  </select>
                </div>

                {/* Perfil do cliente */}
                <div className="space-y-2">
                  <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Perfil do Cliente</label>
                  <select 
                    value={motionClientType}
                    onChange={(e) => setMotionClientType(e.target.value as any)}
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-5 py-4 text-xs font-semibold text-white focus:outline-none focus:border-[#A78BFA]/50"
                  >
                    <option value="Pequeno negócio local">Pequeno negócio local (0.85x)</option>
                    <option value="Cliente médio">Cliente médio (1.30x)</option>
                    <option value="Empresa premium">Empresa premium (2.50x)</option>
                  </select>
                </div>

                {/* Prazo e Observacoes */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Prazo de Entrega</label>
                    <input 
                      type="text"
                      value={motionDeadline}
                      onChange={(e) => setMotionDeadline(e.target.value)}
                      placeholder="Ex: 5 dias úteis"
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-5 py-4 text-xs font-semibold text-white focus:outline-none focus:border-[#A78BFA]/50 transition-all shadow-inner"
                    />
                  </div>
                </div>

                {/* Observacoes Adicionais */}
                <div className="space-y-2">
                  <label className="text-[10px] text-[#A78BFA] font-black uppercase tracking-widest block">Observações Adicionais</label>
                  <textarea 
                    value={motionNotes}
                    onChange={(e) => setMotionNotes(e.target.value)}
                    placeholder="Adicione observações importantes para incluir na proposta..."
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-2xl px-5 py-4 text-xs font-semibold text-white placeholder-[#555] focus:outline-none focus:border-[#A78BFA]/50 transition-all min-h-[80px]"
                  />
                </div>
              </section>
            </div>

            {/* Column 2: Results & Adicionais (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              {/* Additional Services section */}
              <section className="bg-[#1A1A1A] p-8 rounded-[32px] border border-[#2A2A2A] text-left">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-[#A78BFA]">Serviços Pós-Produção & Adicionais</h3>
                  <span className="text-[9px] font-black text-[#888888] bg-[#111111] px-2.5 py-1 rounded-md border border-[#2A2A2A]">Sustentável</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(MOTION_ADDITIONAL_SERVICES_PRESETS).map(([service, info]) => (
                    <label 
                      key={service} 
                      className={cn(
                        "flex items-center justify-between bg-[#111111] p-4 rounded-2xl border cursor-pointer hover:border-[#A78BFA]/30 transition-all select-none",
                        motionAdditionalServices.includes(service) ? "border-[#A78BFA]/40 bg-[#A78BFA]/5" : "border-[#2A2A2A]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox"
                          checked={motionAdditionalServices.includes(service)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setMotionAdditionalServices([...motionAdditionalServices, service]);
                            } else {
                              setMotionAdditionalServices(motionAdditionalServices.filter(s => s !== service));
                            }
                          }}
                          className="w-4 h-4 rounded text-[#A78BFA] bg-[#1A1A1A] border-[#2A2A2A]"
                        />
                        <div className="text-left">
                          <p className="text-xs font-semibold text-white">{service}</p>
                          <p className="text-[9px] text-[#888888] font-bold mt-0.5">Est: +{info.hours}h</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#A78BFA] bg-[#A78BFA]/5 px-2.5 py-1 rounded-lg border border-[#A78BFA]/10">+{formatCurrency(info.price)}</span>
                    </label>
                  ))}
                </div>
              </section>

              {/* Bento Output Metrics Display */}
              <section className="bg-gradient-to-b from-[#1E1A2A] to-[#121118] p-8 rounded-[32px] border border-[#A78BFA]/15 flex flex-col gap-6 text-left relative overflow-hidden shadow-2xl">
                {/* Lilac blur background glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#A78BFA] opacity-[0.03] blur-3xl pointer-events-none rounded-full"></div>

                <div className="flex items-center justify-between relative z-10">
                  <p className="text-[10px] text-[#A78BFA] font-black uppercase tracking-[0.3em]">Resumo Operacional (Flow / Google Veo)</p>
                  <span className="text-[9px] font-black text-[#A78BFA] bg-[#A78BFA]/10 border border-[#A78BFA]/20 px-3 py-1 rounded-full uppercase tracking-widest">Ativo</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                  <div className="bg-[#111111]/70 border border-[#2A2A2A] p-4 rounded-2xl shadow-inner">
                    <span className="text-[8px] text-[#888888] font-black uppercase tracking-wider block mb-1">Créditos Flow</span>
                    <span className="text-sm font-black text-white">{totalCredits}</span>
                    <span className="text-[8px] text-[#888888] font-bold block mt-1 leading-none">{baseCredits} base ({motionDuration}s) + {motionAdjustments}x40</span>
                  </div>

                  <div className="bg-[#111111]/70 border border-[#2A2A2A] p-4 rounded-2xl shadow-inner">
                    <span className="text-[8px] text-[#888888] font-black uppercase tracking-wider block mb-1">Custo Créditos</span>
                    <span className="text-sm font-black text-white">{formatCurrency(creditsCostBRL)}</span>
                    <span className="text-[8px] text-[#888888] font-bold block mt-1 leading-none">Diluído no pacote</span>
                  </div>

                  <div className="bg-[#111111]/70 border border-[#2A2A2A] p-4 rounded-2xl shadow-inner">
                    <span className="text-[8px] text-[#888888] font-black uppercase tracking-wider block mb-1">Ferramentas Pro</span>
                    <span className="text-sm font-black text-white">{formatCurrency(motionToolsCost)}</span>
                    <span className="text-[8px] text-[#888888] font-bold block mt-1 leading-none">{motionTools.length} ativas</span>
                  </div>

                  <div className="bg-[#111111]/70 border border-[#2A2A2A] p-4 rounded-2xl shadow-inner">
                    <span className="text-[8px] text-[#888888] font-black uppercase tracking-wider block mb-1">Mão de Obra</span>
                    <span className="text-sm font-black text-white">{formatCurrency(totalMotionLabor)}</span>
                    <span className="text-[8px] text-[#888888] font-bold block mt-1 leading-none">{motionHours}h criativas + adic.</span>
                  </div>
                </div>

                <div className="w-full h-px bg-[#2A2A2A]"></div>

                {/* Grid Pricing recommendations */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                  {[
                    { title: 'Preço Mínimo', val: motionResult.min, label: 'Negociação local' },
                    { title: 'Sugerido', val: motionResult.suggested, label: 'Valor justo', primary: true },
                    { title: 'Preço Ideal', val: motionResult.ideal, label: 'Valorização de arte' },
                    { title: 'Premium', val: motionResult.premium, label: 'Margem corporativa' }
                  ].map((card, idx) => (
                    <div 
                      key={idx} 
                      className={cn(
                        "p-5 rounded-2xl border flex flex-col justify-between transition-all shadow-inner",
                        card.primary 
                          ? "bg-gradient-to-b from-[#2a1b4d] to-[#120b24] border-[#A78BFA]/30 shadow-lg" 
                          : "bg-[#111111]/60 border-[#2A2A2A]"
                      )}
                    >
                      <div>
                        <span className={cn("text-[8px] font-black uppercase tracking-widest block mb-1", card.primary ? "text-[#A78BFA]" : "text-[#888888]")}>{card.title}</span>
                        <span className="text-base font-black text-white tracking-tighter">{formatCurrency(card.val)}</span>
                      </div>
                      <span className="text-[8px] text-[#888888] font-bold uppercase tracking-wider block mt-3 leading-none">{card.label}</span>
                    </div>
                  ))}
                </div>

                <div className="w-full h-px bg-[#2A2A2A]"></div>

                {/* Summary explaining cost sustainable architecture */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 relative z-10 pt-2">
                  <div className="max-w-xl text-left">
                    <p className="text-[10px] text-[#888888] font-black uppercase tracking-widest mb-1.5 leading-none">Detalhamento Metodológico</p>
                    <p className="text-xs text-[#888888] leading-relaxed font-semibold">
                      O valor do crédito IA representa apenas o processamento computacional. O orçamento final é estruturado sustentando o <span className="text-white">tempo técnico</span>, <span className="text-[#A78BFA] font-bold">direção criativa</span>, pós-produção tradicional de som/montagem, complexidade do escopo do cliente e as licenças de software aplicadas ao vídeo.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        saveToHistory(motionResult.suggested, [motionType, `IA Flow: ${totalCredits} cr`], true);
                      }}
                      className="p-4 sm:p-5 rounded-2xl bg-[#222] hover:bg-[#333] border border-[#333] text-gray-400 hover:text-white transition-all shadow-lg active:scale-95"
                      title="Salvar no Histórico"
                    >
                      <Briefcase size={22} />
                    </button>
                    <button 
                      onClick={() => {
                        setShowProposal(true);
                      }}
                      className="bg-[#A78BFA] text-[#111111] px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center gap-2.5 hover:scale-[1.03] active:scale-[0.97] transition-all shadow-xl shadow-[#A78BFA]/10 hover:shadow-[#A78BFA]/20"
                    >
                      <span>Gerar Proposta</span>
                      <FileText size={18} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </main>
        ) : (
          /* History View - Bento Style */
          <main className="space-y-6">
            <header className="p-8 bg-[#1A1A1A] border border-[#2A2A2A] rounded-[32px]">
              <h2 className="text-3xl font-black tracking-tight">Histórico de Projetos</h2>
              <p className="text-[#888888] font-medium mt-1">Seus orçamentos salvos nos últimos meses.</p>
            </header>

            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-[32px] overflow-hidden p-2">
              <div className="bg-[#111111] rounded-[24px] overflow-hidden border border-[#2A2A2A]">
                {history.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-separate border-spacing-0">
                      <thead>
                        <tr className="bg-[#1A1A1A]/50">
                          <th className="px-8 py-5 text-[10px] font-black text-[#888888] uppercase tracking-[0.2em] border-b border-[#2A2A2A]">Cliente / Serviço</th>
                          <th className="px-8 py-5 text-[10px] font-black text-[#888888] uppercase tracking-[0.2em] border-b border-[#2A2A2A]">Data</th>
                          <th className="px-8 py-5 text-[10px] font-black text-[#888888] uppercase tracking-[0.2em] border-b border-[#2A2A2A]">Valor Final</th>
                          <th className="px-8 py-5 border-b border-[#2A2A2A]"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {history.map((item) => (
                          <tr key={item.id} className="group hover:bg-[#1A1A1A]/30 transition-colors">
                            <td className="px-8 py-6 border-b border-[#1A1A1A]">
                              <div className="font-black text-white tracking-tight">{item.clientName}</div>
                              <div className="text-[10px] text-[#A78BFA] uppercase font-black mt-1 flex flex-wrap gap-1">
                                {item.services?.map((s, idx) => (
                                  <span key={idx} className="after:content-[','] last:after:content-['']">{s}</span>
                                ))}
                              </div>
                            </td>
                            <td className="px-8 py-6 text-sm text-[#888888] border-b border-[#1A1A1A] font-medium">{item.date}</td>
                            <td className="px-8 py-6 border-b border-[#1A1A1A]">
                              <div className="font-mono font-black text-[#F5F2EB] text-lg tracking-tighter">{formatCurrency(item.finalValue)}</div>
                            </td>
                            <td className="px-8 py-6 text-right border-b border-[#1A1A1A]">
                              <button 
                                onClick={() => deleteFromHistory(item.id)}
                                className="p-2.5 text-[#333] hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                              >
                                <Trash2 size={20} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="py-32 text-center flex flex-col items-center gap-6">
                    <div className="w-24 h-24 bg-[#1A1A1A] rounded-[32px] flex items-center justify-center text-[#2A2A2A] shadow-inner">
                      <Briefcase size={40} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-black text-xl tracking-tight">Vazio total por aqui</p>
                      <p className="text-sm text-[#888888] font-medium">Os orçamentos que você salvar aparecerão nesta lista.</p>
                    </div>
                    <button 
                      onClick={() => setView('calculator')}
                      className="bg-[#2A2A2A] text-white px-8 py-4 rounded-2xl hover:bg-[#333] transition-all font-black uppercase text-xs tracking-widest mt-4"
                    >
                      Criar Primeiro Orçamento
                    </button>
                  </div>
                )}
              </div>
            </div>
          </main>
        )}

        {/* Footer - Bento Style */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-[24px] bg-[#1A1A1A] border border-[#2A2A2A] mt-6">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]"></div>
              <span className="text-[10px] font-bold text-[#888888] uppercase tracking-widest">Sincronizado Localmente</span>
            </div>
            <div className="text-[10px] font-bold text-[#888888] uppercase tracking-widest">
              Arquivados: <span className="text-[#F5F2EB]">{history.length} orçamentos</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-black text-[#888888] uppercase tracking-[0.3em]">Freelance Pro v2.4</span>
            <div className="w-px h-4 bg-[#2A2A2A]"></div>
            <a href="#" className="text-[10px] font-black text-[#A78BFA] uppercase tracking-widest hover:underline">Suporte Prioritário</a>
          </div>
        </footer>
      </div>

      {/* Identity & Branding Customize Modal */}
      <AnimatePresence>
        {showBrandingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBrandingModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#161616] border border-[#2A2A2A] rounded-3xl shadow-2xl shadow-black/80 overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center px-6 sm:px-8 py-5 border-b border-[#222]">
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white flex items-center gap-2 font-display">
                    <Sparkles className="text-[#A78BFA]" size={18} />
                    Personalizar Marca / Logotipo
                  </h3>
                  <p className="text-xs text-[#888] font-medium">Configure suas credenciais de designer para carimbar as propostas e o app.</p>
                </div>
                <button 
                  onClick={() => setShowBrandingModal(false)}
                  className="p-2 text-[#555] hover:text-white hover:bg-[#222] rounded-xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Core Contents (Scrollable inside) */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 custom-scrollbar">
                
                {/* LEFT COLUMN: Logo Uploader & Credentials Form */}
                <div className="space-y-6">
                  {/* Logo Drag / Drop / Select Zone */}
                  <div>
                    <span className="block text-xs font-black uppercase text-[#888] tracking-widest mb-2.5">Logotipo do Estúdio / Pessoal</span>
                    <div 
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleLogoDrop}
                      className="border-2 border-dashed border-[#2A2A2A] hover:border-[#A78BFA]/50 rounded-2xl p-6 bg-[#111] transition-all flex flex-col items-center justify-center text-center relative group"
                    >
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        id="brand_logo_input"
                      />
                      
                      <div className="w-14 h-14 rounded-2xl bg-[#1A1A1A] text-[#A78BFA] flex items-center justify-center mb-3 shadow-inner group-hover:scale-105 transition-transform">
                        <Upload size={24} />
                      </div>

                      <p className="text-sm font-black text-white">Arraste seu logotipo ou escolha um arquivo</p>
                      <p className="text-[11px] text-[#555] mt-1">Recomendado PNG transparente ou JPG</p>
                    </div>

                    {customLogo && (
                      <div className="mt-3 flex items-center justify-between p-3 bg-[#111] border border-[#222] rounded-xl">
                        <div className="flex items-center gap-3">
                          <img src={customLogo} className="w-10 h-10 object-contain rounded-lg bg-black/40 p-1 border border-white/10" alt="Logo preview" referrerPolicy="no-referrer" />
                          <div>
                            <p className="text-xs font-black text-white">Logotipo Personalizado Ativo</p>
                            <p className="text-[10px] text-[#555]">Armazenado localmente em seu navegador</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            setCustomLogo(null);
                            localStorage.removeItem('frellow_custom_logo');
                            triggerToast('Logotipo removido!');
                          }}
                          className="text-xs font-bold text-red-400 hover:underline px-3 py-1.5"
                        >
                          Remover
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5Col">
                      <label className="block text-[10px] font-black uppercase text-[#888] tracking-widest">Nome da marca / Estúdio</label>
                      <input 
                        type="text" 
                        value={inputBrandName}
                        onChange={(e) => setInputBrandName(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] hover:border-[#333] focus:border-[#A78BFA] text-sm text-white px-4 py-3 rounded-xl transition-all focus:outline-none font-bold"
                        placeholder="Ex: Frellow"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-[#888] tracking-widest mb-1.5">Subtítulo / Atuação</label>
                      <input 
                        type="text" 
                        value={inputBrandSubtitle}
                        onChange={(e) => setInputBrandSubtitle(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] hover:border-[#333] focus:border-[#A78BFA] text-sm text-white px-4 py-3 rounded-xl transition-all focus:outline-none font-bold"
                        placeholder="Ex: freelance designer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-[#888] tracking-widest mb-1.5">Seu Nome Profissional</label>
                      <input 
                        type="text" 
                        value={inputDesignerName}
                        onChange={(e) => setInputDesignerName(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] hover:border-[#333] focus:border-[#A78BFA] text-sm text-white px-4 py-3 rounded-xl transition-all focus:outline-none font-bold"
                        placeholder="Ex: Priscila Martin"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-[#888] tracking-widest mb-1.5">Localização / Cidade</label>
                      <input 
                        type="text" 
                        value={inputBrandLocation}
                        onChange={(e) => setInputBrandLocation(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] hover:border-[#333] focus:border-[#A78BFA] text-sm text-white px-4 py-3 rounded-xl transition-all focus:outline-none font-bold"
                        placeholder="Ex: Saquarema, RJ"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-[10px] font-black uppercase text-[#888] tracking-widest mb-1.5">Instagram</label>
                      <input 
                        type="text" 
                        value={inputInstagram}
                        onChange={(e) => setInputInstagram(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] hover:border-[#333] focus:border-[#A78BFA] text-xs text-white px-3 py-3 rounded-xl transition-all focus:outline-none font-bold"
                        placeholder="Ex: @seuusername"
                      />
                    </div>

                    <div className="sm:col-span-1">
                      <label className="block text-[10px] font-black uppercase text-[#888] tracking-widest mb-1.5">Telefone Exibição</label>
                      <input 
                        type="text" 
                        value={inputPhone}
                        onChange={(e) => setInputPhone(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] hover:border-[#333] focus:border-[#A78BFA] text-xs text-white px-3 py-3 rounded-xl transition-all focus:outline-none font-bold"
                        placeholder="Ex: (22) 99999-9999"
                      />
                    </div>

                    <div className="sm:col-span-1">
                      <label className="block text-[10px] font-black uppercase text-[#888] tracking-widest mb-1.5">WhatsApp (Apenas Números)</label>
                      <input 
                        type="text" 
                        value={inputWhatsappNumber}
                        onChange={(e) => setInputWhatsappNumber(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] hover:border-[#333] focus:border-[#A78BFA] text-xs text-white px-3 py-3 rounded-xl transition-all focus:outline-none font-bold"
                        placeholder="Ex: 5522992119137"
                      />
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: REAL-TIME BRANDING PREVIEWS MOCKUPS */}
                <div className="bg-[#111] border border-[#222] rounded-2xl p-6 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="block text-xs font-black uppercase text-[#888] tracking-widest mb-4">Visualização em Tempo Real (Mockups)</span>
                    
                    {/* Header Mockup */}
                    <div className="bg-[#181818] border border-[#222] p-4 rounded-xl space-y-2">
                      <p className="text-[10px] text-[#A78BFA] font-black uppercase tracking-wider">Como aparece na barra superior do App:</p>
                      <div className="flex items-center gap-3 bg-[#111] p-3 rounded-lg border border-[#222]">
                        <div className="w-10 h-10 shrink-0 rounded-xl bg-[#14111E] overflow-hidden flex items-center justify-center text-[#111111]">
                          {customLogo ? (
                            <img src={customLogo} className="w-full h-full object-contain" alt="Header Preview" referrerPolicy="no-referrer" />
                          ) : (
                            <div className="w-full h-full p-0.5">
                              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                <rect width="96" height="96" x="2" y="2" rx="24" fill="#14111E" stroke="#A78BFA" strokeWidth="2.5" />
                                <path d="M 26,45 C 26,26 35,26 62,26 C 74,26 74,38 62,38 L 42,38 C 34,38 34,45 34,45 Z" fill="#F3EEFF" />
                                <path d="M 26,59 C 26,52 35,52 54,52 C 60,52 60,60 54,60 L 34,60 C 31,60 26,59 26,59 Z" fill="#A78BFA" />
                                <path d="M 26,73 C 26,66 34,66 34,73 C 34,80 30,81 26,81 Z" fill="#F3EEFF" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-black text-white text-sm tracking-tight leading-none">{inputBrandName || 'Sua Marca'}</div>
                          <div className="text-[9px] text-[#888] font-bold uppercase tracking-widest mt-1.5 leading-none">{inputBrandSubtitle || 'seu segmento'}</div>
                        </div>
                      </div>
                    </div>

                    {/* Letterhead Document Mockup */}
                    <div className="bg-[#181818] border border-[#222] p-4 rounded-xl mt-4 space-y-2">
                      <p className="text-[10px] text-[#A78BFA] font-black uppercase tracking-wider">Como aparece no cabeçalho do PDF impresso:</p>
                      
                      <div className="bg-black p-4 rounded-lg border border-white/5 space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg overflow-hidden bg-[#14111E] border border-white/10 flex items-center justify-center p-0.5">
                              {customLogo ? (
                                <img src={customLogo} className="w-full h-full object-contain rounded-md" alt="Proposal Preview" referrerPolicy="no-referrer" />
                              ) : (
                                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                  <rect width="100" height="100" rx="26" fill="#14111E" stroke="#A78BFA" strokeWidth="3" />
                                  <path d="M 26,45 C 26,26 35,26 62,26 C 74,26 74,38 62,38 L 42,38 C 34,38 34,45 34,45 Z" fill="#F3EEFF" />
                                  <path d="M 26,59 C 26,52 35,52 54,52 C 60,52 60,60 54,60 L 34,60 C 31,60 26,59 26,59 Z" fill="#A78BFA" />
                                  <path d="M 26,73 C 26,66 34,66 34,73 C 34,80 30,81 26,81 Z" fill="#F3EEFF" />
                                </svg>
                              )}
                            </div>
                            <div>
                              <p className="text-[8px] font-black tracking-[0.2em] text-[#A78BFA] uppercase leading-none">DOCUMENTO OFICIAL</p>
                              <p className="text-[8px] text-white/40 uppercase font-bold mt-1 leading-none">
                                {inputBrandLocation || 'Sua Cidade'} • {inputBrandSubtitle || 'Design'}
                              </p>
                            </div>
                          </div>
                          <span className="text-[8px] text-white/30 font-bold">Página 01</span>
                        </div>
                        
                        {/* Summary Block */}
                        <div className="grid grid-cols-2 gap-2 text-[8px] text-white/50 border-t border-white/5 pt-2">
                          <p>Designer: <span className="text-white font-bold">{inputDesignerName || 'Seu Nome'}</span></p>
                          <p className="text-right">Instagram: <span className="text-white font-bold">{inputInstagram || '@instagram'}</span></p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#222] text-[11px] text-[#666] leading-relaxed flex items-start gap-2.5">
                    <Sparkles size={16} className="text-[#A78BFA]/60 shrink-0 mt-0.5" />
                    <span>Ao salvar, os cabeçalhos, rodapés, assinaturas, arquivos DOCX e PDF exportados receberão automaticamente este visual personalizado.</span>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="px-6 sm:px-8 py-5 border-t border-[#222] bg-[#111] flex flex-col sm:flex-row gap-3 justify-between items-center">
                <button 
                  onClick={handleResetBranding}
                  className="flex items-center gap-2 text-xs font-black text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest px-4 py-2 rounded-xl border border-red-500/10 hover:bg-red-500/5 col-span-12"
                  title="Restaurar dados originais da Priscila"
                >
                  <RefreshCw size={14} />
                  Restaurar Priscila Padrão
                </button>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button 
                    onClick={() => setShowBrandingModal(false)}
                    className="flex-1 sm:flex-initial text-xs font-black uppercase text-[#888] bg-transparent border border-[#2A2A2A] hover:bg-[#222] text-center py-3.5 px-6 rounded-2xl transition-all tracking-wider"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSaveBranding}
                    className="flex-1 sm:flex-initial text-xs font-black uppercase text-[#111111] bg-[#A78BFA] hover:bg-[#b098f7] text-center py-3.5 px-7 rounded-2xl transition-all tracking-wider shadow-lg shadow-[#A78BFA]/20"
                  >
                    Salvar Alterações
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
