import { CampaignData } from './types';

export const CAMPAIGN_DATA: CampaignData = {
  name: "#SeuCorpoSuaDilady",
  concept: "A lingerie não é apenas uma roupa de baixo, é a base da confiança. A campanha foca em mostrar que a Dilady tem a peça perfeita para cada momento da vida da mulher.",
  objectives: {
    primary: "Aumentar as vendas do e-commerce em 20% no próximo trimestre.",
    secondary: "Rejuvenescer a base de seguidores e aumentar o engajamento nos Reels.",
    tertiary: "Reforçar a autoridade nas linhas de 'Solução' (Maternidade e Modeladores)."
  },
  personas: [
    {
      id: "nova-mae",
      name: "A Nova Mãe (Maternidade)",
      description: "Busca praticidade, sustentação e conforto extremo. Fase sensível, precisa de acolhimento.",
      needs: ["Praticidade", "Sustentação", "Conforto"],
      productLine: "Maternidade"
    },
    {
      id: "mulher-real",
      name: "A Mulher Real (Curvy & Plus Size)",
      description: "Busca peças que valorizem as curvas sem apertar, com sensualidade e design.",
      needs: ["Valorização", "Sensualidade", "Design"],
      productLine: "Lace Curves"
    },
    {
      id: "pratica",
      name: "A Prática (Modeladores/Básicos)",
      description: "Trabalha fora, quer roupa que não marque e cintas que melhorem a postura/silhueta.",
      needs: ["Não marcar", "Postura", "Silhueta"],
      productLine: "Shapewear"
    }
  ],
  funnel: [
    {
      name: "Topo (Consciência)",
      percentage: 20,
      objective: "Visualização de vídeo",
      format: "Vídeo Manifesto (30s)"
    },
    {
      name: "Meio (Consideração)",
      percentage: 30,
      objective: "Tráfego para o site",
      format: "Carrossel 'Problema vs. Solução'"
    },
    {
      name: "Fundo (Conversão)",
      percentage: 50,
      objective: "Conversão (Compra)",
      format: "DPA (Anúncios Dinâmicos) + Remarketing"
    }
  ],
  calendar: [
    {
      week: 1,
      theme: "Atração",
      focus: "Vídeo Manifesto & Lives",
      actions: ["Lançamento vídeo manifesto", "Live: Consultoria de Tamanho"]
    },
    {
      week: 2,
      theme: "Produto",
      focus: "Linha Modeladores",
      actions: ["Antes e depois (com e sem cinta)", "Foco em benefícios funcionais"]
    },
    {
      week: 3,
      theme: "Emocional",
      focus: "Maternidade e Renda",
      actions: ["Beleza da mãe", "Sensualidade da renda", "Depoimentos"]
    },
    {
      week: 4,
      theme: "Conversão",
      focus: "Liquidação & Urgência",
      actions: ["Semana Frete Grátis", "Leve 3 Pague 2", "Liquidar estoque"]
    }
  ],
  kpis: [
    { label: "ROAS Alvo", value: "4.0" },
    { label: "Conv. E-commerce", value: "1.5% - 2%" },
    { label: "Crescimento Vendas", value: "+20%" }
  ]
};
