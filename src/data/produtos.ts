export interface Produto {
  title: string;
  categoria: string;
  problema: string;
  solucao: string;
  resultado: string;
  /** Imagem WebP otimizada (os PNG originais continuam em /public) */
  media: string;
  mediaWidth: number;
  mediaHeight: number;
  msgDeContato: string;
}

export const PRODUTOS: Produto[] = [
  {
    title: "ERP para Empresas Juniores e Pequenos Negócios",
    categoria: "Software",
    problema: "Necessidade de otimização de processos e gestão de informações.",
    solucao: "Sistema integrado para automação de processos.",
    resultado: "Engajamento da equipe e controle de processos. Tudo em um lugar só.",
    media: "/img/erp.webp",
    mediaWidth: 1200,
    mediaHeight: 534,
    msgDeContato: "Quero saber mais sobre o ERP!",
  },
  {
    title: "Seu Cartão de Visitas em um Chaveiro NFC",
    categoria: "Impressão 3D",
    problema: "Cartões de visita tradicionais são facilmente perdidos e raramente geram interação.",
    solucao: "Chaveiros 3D personalizados com NFC que compartilham contatos, links e redes sociais com apenas um toque.",
    resultado: "Mais praticidade, maior impacto visual e networking moderno que aumenta as chances de conexão e lembrança da marca.",
    media: "/img/nfc.webp",
    mediaWidth: 900,
    mediaHeight: 996,
    msgDeContato: "Quero saber mais sobre o Chaveiro NFC!",
  },
  {
    title: "Atendimento Inteligente no WhatsApp",
    categoria: "IA/Automação",
    problema: "Clientes aguardam resposta e atendimentos se perdem.",
    solucao: "Automação inteligente para WhatsApp com respostas rápidas e organização automática.",
    resultado: "Mais agilidade, melhor experiência para o cliente e aumento nas conversões.",
    media: "/img/wpp.webp",
    mediaWidth: 1200,
    mediaHeight: 800,
    msgDeContato: "Quero saber mais sobre o Atendimento no WhatsApp!",
  },
];

/** Números exibidos na home e na página Sobre */
export const STATS = [
  { value: 30, suffix: "+", label: "Projetos Entregues" },
  { value: 30, suffix: "+", label: "Clientes Atendidos" },
  { value: 20, suffix: "+", label: "Prêmios e Reconhecimentos" },
  { value: 3, suffix: "+", label: "Anos de Atuação" },
];
