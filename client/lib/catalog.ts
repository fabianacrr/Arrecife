import { BRAND_ASSETS } from "@/lib/brand-assets";

export type ProductVariant = { id: string; label: string; price: number; minQuantity?: number };
export type Product = {
  id: string;
  name: string;
  collection: string;
  price: number;
  image: string;
  gallery?: string[];
  description: string;
  variants: ProductVariant[];
};

export const PRODUCTS: Product[] = [
  {
    id: "placa-feliz-natal", name: "Placa Feliz Natal", collection: "Natal Afetivo", price: 14.9,
    image: BRAND_ASSETS.placaFelizNatal,
    description: "Mensagem decorativa em vermelho com floco de neve integrado, criada para aparadores, mesas e cantinhos de Natal.",
    variants: [
      { id: "placa-feliz-natal-10", label: "10 × 9 cm", price: 14.9 },
      { id: "placa-feliz-natal-14", label: "14 × 13,5 cm", price: 19.9 },
      { id: "placa-feliz-natal-18", label: "18 × 15 cm", price: 29.9 },
    ],
  },
  {
    id: "sagrada-familia", name: "Sagrada Família", collection: "Fé & Memória", price: 19.9,
    image: BRAND_ASSETS.sagradaFamilia,
    description: "Uma representação delicada da Sagrada Família, com formas orgânicas e acabamento suave.",
    variants: [{ id: "sagrada-familia-10", label: "10 cm", price: 19.9 }],
  },
  {
    id: "quebra-nozes", name: "Quebra-Nozes", collection: "Natal Afetivo", price: 19.9,
    image: BRAND_ASSETS.quebraNozes,
    gallery: [BRAND_ASSETS.quebraNozesLista, BRAND_ASSETS.quebraNozesDupla],
    description: "Ícone natalino reinterpretado com linhas limpas e textura de impressão 3D, disponível em unidade ou dupla.",
    variants: [
      { id: "quebra-nozes-15-unidade", label: "Unidade · 15,5 × 4,5 cm", price: 19.9 },
      { id: "quebra-nozes-15-dupla", label: "Dupla · 15,5 × 4,5 cm", price: 34.9 },
      { id: "quebra-nozes-21-unidade", label: "Unidade · 21 cm", price: 29.9 },
      { id: "quebra-nozes-21-dupla", label: "Dupla · 21 cm", price: 49.9 },
    ],
  },
  {
    id: "presepio-de-natal", name: "Presépio de Natal", collection: "Fé & Memória", price: 24.9,
    image: BRAND_ASSETS.presepioNatalDourado, gallery: [BRAND_ASSETS.presepioNatal],
    description: "Presépio contemporâneo com estrela em destaque, produzido para celebrar o Natal com afeto e leveza.",
    variants: [
      { id: "presepio-natal-12", label: "12 cm", price: 24.9 },
      { id: "presepio-natal-20", label: "20 cm", price: 34.9 },
    ],
  },
  {
    id: "trio-de-renas", name: "Trio de Renas", collection: "Natal Afetivo", price: 12.9,
    image: BRAND_ASSETS.trioRenas,
    description: "Três pequenas renas em poses diferentes para compor uma cena natalina delicada e divertida.",
    variants: [{ id: "trio-renas", label: "Trio · 5 cm, 5 cm e 4 cm", price: 12.9 }],
  },
  {
    id: "anjo-de-natal", name: "Anjo de Natal", collection: "Fé & Memória", price: 24.9,
    image: BRAND_ASSETS.anjoNatal,
    description: "Anjo de desenho vazado com auréola dourada, pensado para criar uma iluminação acolhedora na decoração.",
    variants: [
      { id: "anjo-natal-14", label: "14,5 cm", price: 24.9 },
      { id: "anjo-natal-18", label: "18,5 cm", price: 34.9 },
      { id: "anjo-natal-kit", label: "Kit · 14,5 cm + 18,5 cm", price: 49.9 },
    ],
  },
  {
    id: "mini-bonecos-natalinos", name: "Mini Bonecos Natalinos", collection: "Natal Afetivo", price: 12.9,
    image: BRAND_ASSETS.bonecoNatalinoNoel,
    gallery: [BRAND_ASSETS.bonecoNatalino],
    description: "Miniaturas natalinas de 6 cm para presentear, decorar a mesa ou montar pequenas composições.",
    variants: [
      { id: "mini-boneco-6-unidade", label: "Unidade · 6 cm", price: 14.9 },
      { id: "mini-boneco-6-atacado", label: "5 ou mais · 6 cm", price: 12.9, minQuantity: 5 },
    ],
  },
  {
    id: "arvore-de-natal", name: "Árvore de Natal", collection: "Natal Afetivo", price: 19.9,
    image: BRAND_ASSETS.arvoreNatal,
    description: "Árvore decorativa em verde profundo, com tronco marrom e estrela dourada para finalizar a composição.",
    variants: [
      { id: "arvore-natal-11", label: "11 cm", price: 19.9 },
      { id: "arvore-natal-15", label: "15 cm", price: 24.9 },
    ],
  },
  {
    id: "copo-monster-porta-lata",
    name: "Copo Monster — Porta-lata",
    collection: "Mesa & Afeto",
    price: 44.9,
    image: BRAND_ASSETS.copoMonster,
    description: "Porta-lata para energético com formato de moletom e acabamento detalhado. Produzido sob encomenda, com combinação de cores escolhida junto com você.",
    variants: [
      { id: "copo-monster-porta-lata-cor-personalizada", label: "Cores a combinar", price: 44.9 },
    ],
  },
  {
    id: "trofeu-democracia",
    name: "Troféu Democracia",
    collection: "Personalizados",
    price: 19.9,
    image: BRAND_ASSETS.trofeuDemocracia,
    description: "Troféu personalizado em formato de estrela, com base inspirada no mapa de Pernambuco. A mensagem e a data são combinadas após a compra.",
    variants: [
      { id: "trofeu-democracia-personalizado", label: "Texto e data a combinar", price: 19.9 },
    ],
  },
  {
    id: "presepio-estrela-de-belem",
    name: "Presépio Estrela de Belém",
    collection: "Fé & Memória",
    price: 29.9,
    image: BRAND_ASSETS.presepioEstrelaBelem,
    description: "Presépio completo emoldurado pela Estrela de Belém, com Sagrada Família, Reis Magos e animais em uma composição delicada de 13 cm.",
    variants: [
      { id: "presepio-estrela-de-belem-13", label: "13 cm", price: 29.9 },
    ],
  },
  {
    id: "placa-ore-e-confie",
    name: "Placa Ore e Confie + Mini Jesus",
    collection: "Fé & Memória",
    price: 19.9,
    image: BRAND_ASSETS.oreEConfie,
    description: "Placa decorativa com a mensagem Ore e Confie, acabamento texturizado e Mini Jesus colorido, criada para levar fé e afeto ao ambiente.",
    variants: [
      { id: "placa-ore-e-confie-mini-jesus", label: "Placa + Mini Jesus", price: 19.9 },
    ],
  },
  {
    id: "kit-ore-e-confie-bandeja",
    name: "Kit Ore e Confie + Mini Jesus + Bandeja",
    collection: "Fé & Memória",
    price: 45.9,
    image: BRAND_ASSETS.oreEConfieBandeja,
    description: "Composição completa com placa Ore e Confie, Mini Jesus colorido e bandeja coordenada, pronta para decorar um cantinho de fé e afeto.",
    variants: [
      { id: "kit-ore-e-confie-mini-jesus-bandeja", label: "Kit completo", price: 45.9 },
    ],
  },
  {
    id: "kit-completo-ore-e-confie-porta-vela",
    name: "Kit Completo Ore e Confie + Porta-Vela",
    collection: "Fé & Memória",
    price: 49.9,
    image: BRAND_ASSETS.oreEConfieBandejaVela,
    description: "Kit completo com bandeja, placa Ore e Confie, Mini Jesus colorido e porta-vela coordenado para criar um cantinho acolhedor de fé.",
    variants: [
      { id: "kit-ore-e-confie-mini-jesus-bandeja-porta-vela", label: "Kit completo com porta-vela", price: 49.9 },
    ],
  },
];

export const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
