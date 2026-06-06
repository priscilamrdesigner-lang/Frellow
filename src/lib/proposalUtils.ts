import { SelectedService } from '../types';

export interface ProposalContent {
  title: string;
  pitch: string;
  benefits: string[];
}

export function generateProposalText(services: SelectedService[]): ProposalContent {
  const hasSocialMedia = services.some(s => s.category === 'Social Media');
  const hasDesign = services.some(s => s.category === 'Design Digital' || s.category === 'Design Impresso');
  const hasIdentity = services.some(s => s.category === 'Identidade Visual');
  const hasVideo = services.some(s => s.category === 'Vídeo e Motion');
  const hasStaticWeb = services.some(s => s.category?.includes('Sites') || s.category?.includes('Criação de Sites'));

  let title = "Proposta de Design Estratégico";
  let pitch = "Hoje em dia, o cliente compra primeiro pelo visual. Um design organizado e profissional ajuda seu negócio a chamar mais atenção e gerar mais confiança.";
  const benefits = ["Visual mais profissional", "Mais destaque para sua marca"];

  if (hasStaticWeb) {
    title = "Proposta de Desenvolvimento Web Estático";
    pitch = "Seu negócio no topo do jogo digital. Desenvolvemos páginas e sites institucionais de altíssima performance com puro HTML, CSS e JavaScript — garantindo carregamento instantâneo, design de alta conversão e otimização absoluta para o Google.";
    benefits.push(
      "Velocidade de carregamento incrível (puro HTML/JS)",
      "Design focado 100% em conversão e vendas",
      "Otimização absoluta de SEO para busca orgânica",
      "Experiência mobile impecável para captação de leads",
      "Zero lentidão de plataformas pesadas"
    );
  } else if (hasSocialMedia && !hasIdentity) {
    title = "Proposta de Presença Digital";
    pitch = "";
    benefits.push("Instagram profissional", "Engajamento com o bairro", "Comunicação clara");
  } else if (hasIdentity) {
    title = "Proposta de Identidade Visual";
    pitch = "Sua marca é o que as pessoas dizem sobre seu negócio quando você não está na sala. Uma identidade visual profissional garante que você seja lembrado e respeitado.";
    benefits.push("Marca memorável", "Diferenciação da concorrência", "Valorização do serviço");
  } else if (hasDesign && !hasSocialMedia) {
    title = "Proposta de Comunicação Visual";
    pitch = "Comunicação eficiente vende. Artes bem pensadas para seu negócio garantem que sua mensagem chegue clara ao cliente, facilitando a decisão de compra.";
    benefits.push("Material de alta qualidade", "Facilidade de entendimento", "Aumento de conversão");
  }

  if (hasVideo) {
    benefits.push("Vídeos dinâmicos e atraentes");
  }

  return { title, pitch: pitch.trim(), benefits: Array.from(new Set(benefits)) };
}
