import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Download, 
  Copy, 
  FileText,
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Target,
  Trophy,
  X
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SelectedService, BudgetResult, IAMotionConfig, IAMotionTool } from '../types';
import { generateProposalText } from '../lib/proposalUtils';
import { formatCurrency, cn } from '../lib/utils';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import { saveAs } from 'file-saver';

// Default gorgeous vector Frellow logo for the proposals
export function FrellowProposalLogo() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="100" height="100" rx="26" fill="#14111E" stroke="#A78BFA" strokeWidth="3" />
      <path d="M 26,45 C 26,26 35,26 62,26 C 74,26 74,38 62,38 L 42,38 C 34,38 34,45 34,45 Z" fill="#F3EEFF" />
      <path d="M 26,59 C 26,52 35,52 54,52 C 60,52 60,60 54,60 L 34,60 C 31,60 26,59 26,59 Z" fill="#A78BFA" />
      <path d="M 26,73 C 26,66 34,66 34,73 C 34,80 30,81 26,81 Z" fill="#F3EEFF" />
    </svg>
  );
}

interface CommercialProposalProps {
  clientName: string;
  selectedServices: SelectedService[];
  result: BudgetResult;
  onClose: () => void;
  triggerToast: (msg: string) => void;
  iaConfig?: IAMotionConfig | null;
  activeIAMotionTool?: IAMotionTool | null;
  isMotion?: boolean;
  motionDetails?: any;
  customLogo?: string | null;
  brandName?: string;
  brandSubtitle?: string;
  designerName?: string;
  brandLocation?: string;
  instagram?: string;
  phone?: string;
  whatsappNumber?: string;
}

export default function CommercialProposal({ 
  clientName, 
  selectedServices, 
  result, 
  onClose,
  triggerToast,
  iaConfig,
  activeIAMotionTool,
  isMotion = false,
  motionDetails,
  customLogo = null,
  brandName = 'Frellow',
  brandSubtitle = 'freelance designer e estrategista',
  designerName = 'Priscila Martin',
  brandLocation = 'Saquarema, RJ',
  instagram = '@priscila.mdesigner',
  phone = '(22) 99211-9137',
  whatsappNumber = '5522992119137'
}: CommercialProposalProps) {
  const proposalRef = useRef<HTMLDivElement>(null);
  
  const content = isMotion 
    ? {
        title: motionDetails?.motionType || 'Motion Design IA',
        pitch: 'Animação e simulação aceleradas por inteligência artificial, direção de arte técnica requintada e pós-produção integrada para gerar engajamento absoluto.',
        benefits: [
          `Vídeo finalizado nos formatos ideais: ${motionDetails?.formats?.join(', ') || 'Vertical 9:16'}`,
          `Edição profissional integrada usando ferramentas de elite (${motionDetails?.tools?.join(', ') || 'Flow, CapCut'})`,
          `Processo otimizado com até ${motionDetails?.adjustments || 5} revisões e ajustes de renderização`,
          `Serviços adicionais refinados: ${motionDetails?.additionalServices?.join(', ') || 'Direção de som e montagem'}`
        ]
      }
    : generateProposalText(selectedServices);

  const today = new Date();
  const validity = new Date();
  validity.setDate(today.getDate() + 10);

  const [resumed, setResumed] = React.useState(false);

  const [isGenerating, setIsGenerating] = React.useState(false);
  const [statusText, setStatusText] = React.useState('');

  const downloadPDF = async () => {
    if (!proposalRef.current) return;
    
    setIsGenerating(true);
    setStatusText('Preparando...');
    triggerToast('Gerando proposta profissional...');
    
    try {
      const pages = proposalRef.current.querySelectorAll('[data-pdf-page="true"]');
      const pdf = new jsPDF({ 
        orientation: 'p', 
        unit: 'mm', 
        format: 'a4', 
      });

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        setStatusText(`Capturando página ${i + 1}...`);
        
        const dataUrl = await toPng(page, {
          quality: 1,
          pixelRatio: 2,
          backgroundColor: '#000000',
        });

        if (i > 0) pdf.addPage();
        
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
      }
      
      const filename = `proposta_${clientName.trim().toLowerCase().replace(/\s+/g, '_') || 'cliente'}.pdf`;
      pdf.save(filename);
      
      triggerToast('Proposta baixada com sucesso!');
    } catch (error: any) {
      console.error('PDF Error:', error);
      triggerToast(`Erro ao gerar PDF: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setStatusText('');
    }
  };

  const downloadDOCX = async () => {
    triggerToast('Gerando arquivo DOCX...');
    
    try {
      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({
              text: "PROPOSTA COMERCIAL",
              heading: HeadingLevel.HEADING_1,
              alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
              text: content.title,
              heading: HeadingLevel.HEADING_2,
              alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
              children: [
                new TextRun({ text: `Cliente: ${clientName || 'Não especificado'}`, bold: true }),
              ],
              spacing: { before: 400, after: 200 },
            }),
            new Paragraph({
              children: [
                new TextRun({ text: `Data: ${today.toLocaleDateString('pt-BR')}` }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: `Validade: ${validity.toLocaleDateString('pt-BR')}` }),
              ],
              spacing: { after: 400 },
            }),
            new Paragraph({
              text: "INTRODUÇÃO",
              heading: HeadingLevel.HEADING_3,
            }),
            new Paragraph({
              text: content.pitch,
              spacing: { after: 400 },
            }),
            new Paragraph({
              text: "SERVIÇOS INCLUSOS",
              heading: HeadingLevel.HEADING_3,
            }),
            ...selectedServices.map(s => new Paragraph({
              text: `• ${s.name}`,
              bullet: { level: 0 },
            })),
            new Paragraph({
              text: "BENEFÍCIOS PARA O SEU NEGÓCIO",
              heading: HeadingLevel.HEADING_3,
              spacing: { before: 400 },
            }),
            ...content.benefits.map(b => new Paragraph({
              text: `• ${b}`,
              bullet: { level: 0 },
            })),
            new Paragraph({
              text: "INVESTIMENTO",
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 600, after: 200 },
            }),
            new Paragraph({
              children: [
                new TextRun({ text: `Total: ${formatCurrency(result.suggested)}`, bold: true, size: 32 }),
              ],
            }),
            new Paragraph({
              text: "Condições: 50% entrada + 50% entrega",
              spacing: { after: 400 },
            }),
            new Paragraph({
              text: `${brandLocation?.split(',')[0] || 'Saquarema'} • ${brandName}`,
              alignment: AlignmentType.CENTER,
              spacing: { before: 1000 },
            }),
          ],
        }],
      });

      const blob = await Packer.toBlob(doc);
      const filename = `proposta_${clientName.trim().toLowerCase().replace(/\s+/g, '_') || 'cliente'}.docx`;
      saveAs(blob, filename);
      triggerToast('DOCX baixado com sucesso!');
    } catch (error) {
      console.error('DOCX Error:', error);
      triggerToast('Erro ao gerar DOCX');
    }
  };

  const copyProposalLink = () => {
    // Simple text version for copy/paste
    const text = `
Proposta Comercial - ${clientName || 'Seu Negócio'}
Serviços: ${selectedServices.map(s => s.name).join(', ')}
Investimento: ${formatCurrency(result.suggested)}
Validade: ${validity.toLocaleDateString('pt-BR')}
    `.trim();
    navigator.clipboard.writeText(text);
    triggerToast('Texto da proposta copiado!');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-5xl h-full max-h-[90vh] bg-[#111111] rounded-[32px] border border-[#2A2A2A] shadow-2xl flex flex-col md:flex-row overflow-hidden"
      >
        {/* Sidebar Controls */}
        <div className="w-full md:w-72 bg-[#1A1A1A] border-b md:border-b-0 md:border-r border-[#2A2A2A] p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#A78BFA]">Proposta Visual</h2>
              <button 
                onClick={onClose}
                className="p-1 hover:bg-[#2A2A2A] rounded-lg text-[#666] hover:text-white transition-colors"
                id="close-proposal"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 bg-[#111111] border border-[#2A2A2A] rounded-2xl space-y-2">
              <p className="text-[10px] text-[#888888] font-bold uppercase">Status</p>
              <div className="flex items-center gap-2 text-[#A78BFA]">
                <ShieldCheck size={14} />
                <span className="text-xs font-bold font-mono">DOCUMENTO PREMIUM</span>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={downloadPDF}
                disabled={isGenerating}
                className={cn(
                  "w-full flex items-center justify-between p-3.5 rounded-xl font-bold text-xs transition-all",
                  isGenerating ? "bg-[#333] text-[#666] cursor-wait" : "bg-[#A78BFA] text-[#111111] hover:scale-[1.02] active:scale-[0.98]"
                )}
              >
                <span>{isGenerating ? statusText : 'Baixar PDF'}</span>
                {isGenerating ? (
                   <motion.div
                     animate={{ rotate: 360 }}
                     transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                   >
                     <Zap size={16} />
                   </motion.div>
                ) : (
                  <Download size={16} />
                )}
              </button>
              
              <button 
                onClick={downloadDOCX}
                className="w-full flex items-center justify-between p-3.5 bg-[#2A2A2A] text-white rounded-xl font-bold text-xs transition-all hover:bg-[#333]"
              >
                <span>Baixar Word (.docx)</span>
                <FileText size={16} className="text-[#A78BFA]" />
              </button>

              <button 
                onClick={copyProposalLink}
                className="w-full flex items-center justify-between p-3.5 bg-[#2A2A2A] text-white rounded-xl font-bold text-xs transition-all hover:bg-[#333]"
              >
                <span>Copiar Texto</span>
                <Copy size={16} />
              </button>

              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSdbrgLSg2yS0D08Tb2E5uICIjzJDMggbTFyxMUhv_0FPB1mGA/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3.5 bg-[#A78BFA]/10 text-[#A78BFA] border border-[#A78BFA]/20 rounded-xl font-bold text-xs transition-all hover:bg-[#A78BFA]/20"
              >
                <span>Link do Briefing</span>
                <MessageSquare size={16} />
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <span className="text-[10px] text-[#888888] font-bold uppercase">Versão Resumida</span>
                <button 
                  onClick={() => setResumed(!resumed)}
                  className={cn(
                    "w-10 h-5 rounded-full transition-colors relative",
                    resumed ? "bg-[#A78BFA]" : "bg-[#2A2A2A]"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-3 h-3 rounded-full bg-white transition-all",
                    resumed ? "right-1" : "left-1"
                  )}></div>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#2A2A2A] space-y-4">
            <div className="flex flex-col items-center gap-3">
              <div className="p-2 bg-white rounded-xl">
                <QRCodeSVG value={`https://wa.me/${whatsappNumber}?text=Olá, quero aprovar a proposta de ${formatCurrency(result.suggested)}`} size={80} />
              </div>
              <p className="text-[10px] text-[#555] font-bold uppercase text-center leading-tight">Escaneie para<br/>WhatsApp</p>
            </div>
          </div>
        </div>

        {/* Proposal Preview (Scrollable) */}
        <div className="flex-1 overflow-y-auto bg-[#0a0a0a] custom-scrollbar p-0 sm:p-4">
          <div 
            ref={proposalRef}
            data-proposal-container="true"
            className="flex flex-col gap-0 mx-auto w-full max-w-[800px] shadow-2xl bg-[#0a0a0a]"
          >
            {/* PAGE 1: Branding, Header, Intro, Services */}
            <div 
              data-pdf-page="true"
              className="bg-[#000000] text-white overflow-hidden w-full flex flex-col font-sans shrink-0 relative"
              style={{ height: '1131px', width: '800px' }}
            >
              <div className="p-14 sm:p-16 flex flex-col h-full">
                {/* Header Meta */}
                <div className="flex justify-between items-start mb-16">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 shrink-0 rounded-xl overflow-hidden bg-[#14111E] border border-white/10 flex items-center justify-center p-0.5">
                      {customLogo ? (
                        <img src={customLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" referrerPolicy="no-referrer" />
                      ) : (
                        <FrellowProposalLogo />
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[9px] font-black tracking-[0.3em] text-[#A78BFA] uppercase leading-none">Documento Oficial</p>
                      <p className="text-[10px] font-medium text-white/30 uppercase tracking-widest pt-0.5">{brandLocation} • {brandSubtitle}</p>
                    </div>
                  </div>
                  <div className="flex gap-10 text-right">
                    <div>
                      <p className="text-[8px] text-white/20 font-bold uppercase tracking-widest mb-1">Emissão</p>
                      <p className="text-[10px] font-bold text-white/60">{today.toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div className="w-px h-8 bg-white/5"></div>
                    <div>
                      <p className="text-[8px] text-white/20 font-bold uppercase tracking-widest mb-1">Validade</p>
                      <p className="text-[10px] font-bold text-[#A78BFA]/80">{validity.toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                </div>

                {/* Title Section */}
                <div className="grid grid-cols-12 gap-8 mb-12">
                  <div className="col-span-8">
                    <h1 className="text-5xl font-display font-black tracking-tight leading-[0.95] uppercase">
                      {isMotion ? 'MOTION' : 'PROPOSTA'} <br/>
                      <span className="text-[#A78BFA]">{isMotion ? 'DESIGN IA' : 'ESTRATÉGICA'}</span>
                    </h1>
                  </div>
                  <div className="col-span-4 self-end text-right border-l border-white/10 pl-6 h-fit">
                    <p className="text-[9px] text-white/30 font-bold uppercase tracking-[0.2em] mb-1.5 leading-none">PARA:</p>
                    <p className="text-xl font-display font-bold text-white tracking-tight leading-tight">{clientName || 'Seu Negócio'}</p>
                  </div>
                </div>

                {/* Pitch Intro */}
                {!resumed && content.pitch && (
                  <div className="mb-10 bg-white/[0.03] p-8 rounded-2xl border border-white/5 relative overflow-hidden">
                    {(activeIAMotionTool || isMotion) && (
                       <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                         <Zap size={80} />
                       </div>
                    )}
                    <div className="flex gap-6 items-start relative z-10">
                      <div className="text-[#A78BFA] shrink-0 opacity-40">
                        <svg width="22" height="18" viewBox="0 0 40 30" fill="currentColor"><path d="M0 17.V30H12.V17.H5.C5. 12. 8. 8. 12. 5.L9. 0C3. 4. 0 11. 0 17.ZM21. 17.V30H34.V17.H27C27 12. 29. 8. 34. 5.L30. 0C24. 4. 21. 11. 21. 17.Z"/></svg>
                      </div>
                      <div className="space-y-4">
                        <p className="text-[15px] font-medium leading-relaxed text-white/70 italic">
                          {content.pitch}
                        </p>
                        {(activeIAMotionTool || isMotion) && (
                          <div className="pt-2 border-t border-white/5 flex flex-wrap gap-4">
                            <div className="flex items-center gap-2">
                              <Zap size={10} className="text-[#A78BFA]" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-[#A78BFA]/60">Animação IA Ativa</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-white/20"></div>
                              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                                {isMotion ? 'FLOW / GOOGLE VEO' : activeIAMotionTool?.name}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Services Section */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-[#A78BFA] whitespace-nowrap">
                      {isMotion ? 'ESPECIFICAÇÕES DO MOTION IA' : 'SERVIÇOS INCLUSOS NO PROJETO'}
                    </h3>
                    <div className="w-full h-px bg-white/10"></div>
                  </div>
                  
                  {isMotion ? (
                    <div className="space-y-4 text-left">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                          <span className="text-[9px] text-white/30 font-black uppercase tracking-wider block mb-1">Tipo de Motion</span>
                          <span className="text-sm font-bold text-[#A78BFA]">{motionDetails?.motionType}</span>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                          <span className="text-[9px] text-white/30 font-black uppercase tracking-wider block mb-1">Duração do Vídeo</span>
                          <span className="text-sm font-bold text-white">{motionDetails?.duration} segundos</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                          <span className="text-[9px] text-white/30 font-black uppercase tracking-wider block mb-1">Formatos</span>
                          <span className="text-xs font-bold text-white">{motionDetails?.formats?.join(' / ') || 'Não especificado'}</span>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                          <span className="text-[9px] text-white/30 font-black uppercase tracking-wider block mb-1">Ajustes Inclusos</span>
                          <span className="text-xs font-bold text-[#A78BFA]">{motionDetails?.adjustments} revisões/renders</span>
                        </div>
                      </div>

                      <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                        <span className="text-[9px] text-white/30 font-black uppercase tracking-wider block mb-1">Arsenal de Ferramentas Ativadas</span>
                        <span className="text-xs font-semibold text-white/80">{motionDetails?.tools?.join(', ')}</span>
                      </div>

                      {motionDetails?.additionalServices?.length > 0 && (
                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                          <span className="text-[9px] text-white/30 font-black uppercase tracking-wider block mb-1">Serviços Adicionais Inclusos</span>
                          <span className="text-xs font-semibold text-white/60">{motionDetails?.additionalServices?.join(', ')}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-3">
                      {selectedServices.map(s => (
                        <div key={s.id} className="bg-white/[0.02] border border-white/5 p-5 rounded-xl flex items-center justify-between transition-all group">
                          <div className="flex items-center gap-5">
                            <div className="w-9 h-9 rounded-lg bg-[#A78BFA]/10 flex items-center justify-center text-[#A78BFA]/70">
                              <Zap size={16} />
                            </div>
                            <div>
                              <p className="text-[15px] font-bold text-white tracking-tight leading-none mb-1.5">{s.name}</p>
                              <p className="text-[8px] text-white/30 font-black uppercase tracking-widest">PROJETO ESTRATÉGICO</p>
                            </div>
                          </div>
                          <div className="text-right opacity-0 group-hover:opacity-100 transition-opacity">
                            <CheckCircle2 size={14} className="text-[#A78BFA]/40" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Page Footer Mark */}
                <div className="mt-auto pt-8 flex justify-between items-center text-[8px] font-bold text-white/10 uppercase tracking-widest">
                  <p>{brandLocation?.split(',')[0] || 'Saquarema'} • {designerName}</p>
                  <p>Página 01</p>
                </div>
              </div>
            </div>

            {/* PAGE 2: Differentials, Investment, Contact, Footer */}
            <div 
              data-pdf-page="true"
              className="bg-[#000000] text-white overflow-hidden w-full flex flex-col font-sans shrink-0 relative border-t border-white/5"
              style={{ height: '1131px', width: '800px' }}
            >
              <div className="p-14 sm:p-16 flex flex-col h-full">
                {/* Benefits / Differentials Section */}
                {!resumed && (
                  <section className="mb-14">
                    <div className="flex items-center gap-4 mb-8">
                      <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-[#A78BFA] whitespace-nowrap">DIFERENCIAIS E VALOR COGNITIVO</h3>
                      <div className="w-full h-px bg-white/10"></div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                      {content.benefits.map((b, i) => (
                        <div key={i} className="space-y-2.5">
                           <div className="flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]"></div>
                             <p className="text-[9px] font-black text-white/30 tracking-[0.15em] uppercase leading-none">RESULTADO #{i + 1}</p>
                           </div>
                           <p className="text-[14px] text-white/60 leading-relaxed font-medium pl-3.5 border-l border-white/5">{b}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Investment Section */}
                <section className="mb-14">
                  <div className="bg-[#050505] border border-white/10 rounded-2xl p-10 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="text-center md:text-left space-y-2">
                      <h3 className="text-[8px] font-black uppercase tracking-[0.4em] text-[#A78BFA]">VALOR TOTAL DO INVESTIMENTO</h3>
                      <p className="text-5xl font-display font-black tracking-tighter text-white leading-none">
                        {formatCurrency(result.suggested)}
                      </p>
                      <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.15em] pt-1 leading-relaxed">
                        CONDIÇÕES: 50% ENTRADA + 50% NA ENTREGA FINAL <br/>
                        {isMotion ? (
                          <span className="text-[#A78BFA]/40 font-black">INCLUI PROCESSAMENTO IA COM {motionDetails?.credits} CRÉDITOS E {motionDetails?.adjustments} AJUSTES EM FLOW</span>
                        ) : (
                          activeIAMotionTool && <span className="text-[#A78BFA]/40 font-black">INCLUI LICENCIAMENTO E PROCESSAMENTO IA ({activeIAMotionTool.name})</span>
                        )}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-6 border-t md:border-t-0 md:border-l border-white/5 pt-8 md:pt-0 md:pl-10">
                      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-[#A78BFA]/40">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30 leading-none mb-1.5">PRAZO DE ENTREGA</p>
                        <p className="text-[11px] text-[#A78BFA] font-bold uppercase tracking-widest leading-none">
                          {isMotion ? (motionDetails?.deadline || '5 DIAS ÚTEIS') : '3 DIAS ÚTEIS'}
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
 
                {/* Contact & Professional Info Section */}
                <div className="mt-auto">
                   <div className="grid grid-cols-12 gap-8 items-end">
                      <div className="col-span-7">
                        <div className="flex items-center gap-5 p-6 bg-white/[0.02] border border-white/5 rounded-2xl mb-8">
                          <div className="w-12 h-12 rounded-full border border-white/10 bg-[#A78BFA]/5 flex items-center justify-center text-[#A78BFA]">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                          </div>
                          <div className="text-left">
                            <p className="text-[12px] font-black uppercase tracking-[0.2em] text-white mb-1 leading-none font-display">PRISCILA MARTIN</p>
                            <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest">freelance designer & estrategista</p>
                          </div>
                        </div>
 
                        {isMotion ? (
                          <div className="mb-8 p-6 border border-[#A78BFA]/20 bg-[#A78BFA]/5 rounded-2xl">
                             <h5 className="text-[10px] font-black text-[#A78BFA] uppercase tracking-widest mb-3">Escopo do Motion Design IA</h5>
                             <div className="space-y-2 text-left">
                                <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]"></div>
                                  <p className="text-[11px] text-white/70 leading-relaxed">Vídeo de animação com duração de <span className="text-white font-bold">{motionDetails?.duration || 10}s</span> e suporte generativo <span className="text-white font-bold">Flow / Google Veo</span> consumindo <span className="text-white font-bold">{motionDetails?.credits?.toLocaleString()} créditos</span>.</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]"></div>
                                  <p className="text-[11px] text-white/70 leading-relaxed">Processo inclui: direção de arte, geração inteligente, cortes adicionais, <span className="text-white font-bold">{motionDetails?.adjustments} revisões</span> de render e pós-produção integrada.</p>
                                </div>
                                {motionDetails?.notes ? (
                                  <div className="pt-2 border-t border-white/5 mt-1">
                                    <p className="text-[10px] text-white/40 leading-normal"><span className="text-white/60 font-bold">OBSERVAÇÕES:</span> {motionDetails.notes}</p>
                                  </div>
                                ) : null}
                             </div>
                          </div>
                        ) : activeIAMotionTool ? (
                          <div className="mb-8 p-6 border border-[#A78BFA]/20 bg-[#A78BFA]/5 rounded-2xl">
                             <h5 className="text-[10px] font-black text-[#A78BFA] uppercase tracking-widest mb-3">Escopo Tecnológico Ativo</h5>
                             <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]"></div>
                                  <p className="text-[11px] text-white/70 leading-relaxed">O projeto utiliza <span className="text-white font-bold">{activeIAMotionTool.name}</span> para renderização cinematográfica em <span className="text-white font-bold">{iaConfig?.resolution || '1080p'}</span>.</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]"></div>
                                  <p className="text-[11px] text-white/70 leading-relaxed">Este orçamento inclui: criação visual, animação em IA, consumo de tokens, renderizações, direção criativa, edição e finalização.</p>
                                </div>
                             </div>
                          </div>
                        ) : null}

                        <div className="flex justify-between items-center text-white/20">
                          <div className="flex items-center gap-3">
                            <div className="text-[#A78BFA]/40">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                            </div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.1em]">{brandLocation} • Brasil</p>
                          </div>
                          
                          <div className="flex gap-8">
                             <p className="text-[9px] font-bold tracking-[0.05em]">{instagram}</p>
                             <p className="text-[9px] font-bold tracking-[0.05em]">{phone}</p>
                          </div>
                        </div>
                      </div>

                      <div className="col-span-5 text-right flex flex-col items-end">
                        <div className="w-24 h-24 p-2 bg-white rounded-2xl mb-4">
                           <QRCodeSVG value={`https://wa.me/${whatsappNumber}?text=Olá, quero aprovar a proposta de ${formatCurrency(result.suggested)}`} size={80} />
                        </div>
                        <p className="text-[8px] font-black uppercase tracking-[0.4em] text-white/20 leading-tight">ESCANEIE PARA<br/>APROVAR VIA WHATSAPP</p>
                      </div>
                   </div>

                   <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-center text-[8px] font-bold text-white/10 uppercase tracking-widest">
                    <p>© 2024 • TODOS OS DIREITOS RESERVADOS</p>
                    <p>Página 02</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
