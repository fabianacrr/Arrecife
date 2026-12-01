import { Link, useLocation } from "react-router-dom";

const TITLES: Record<string, { eyebrow: string; title: string; body: string }> = {
  "/produtos": { eyebrow: "Curadoria ArRECIFE", title: "Todos os produtos", body: "Explore objetos singulares, numerados e assinados pelo nosso ateliê." },
  "/produto": { eyebrow: "Peça singular", title: "Detalhes do produto", body: "A página completa desta peça está sendo preparada para você." },
  "/colecoes": { eyebrow: "Conceito & território", title: "Nossas coleções", body: "Descubra as histórias e matérias que inspiram cada coleção." },
  "/conta": { eyebrow: "Área do cliente", title: "Minha conta", body: "Acesse seus pedidos, endereços e dados pessoais." },
  "/carrinho": { eyebrow: "Sua seleção", title: "Carrinho", body: "Suas peças escolhidas aparecerão aqui." },
  "/checkout": { eyebrow: "Finalizar pedido", title: "WhatsApp", body: "Confirme produtos, entrega e pagamento diretamente com a equipe ArRECIFE." },
};

export default function PlaceholderPage() {
  const location = useLocation();
  const content = TITLES[location.pathname] ?? { eyebrow: "ArRECIFE", title: "Em breve", body: "Esta experiência está sendo preparada com cuidado." };

  return (
    <section className="flex min-h-[560px] items-center justify-center px-5 py-20 sm:px-10 lg:px-20">
      <div className="flex max-w-2xl flex-col items-center gap-5 text-center">
        <span className="font-sans text-[13px] font-bold uppercase tracking-[0.12em] text-brown">{content.eyebrow}</span>
        <h1 className="font-heading text-5xl font-medium text-ink sm:text-6xl">{content.title}</h1>
        <p className="max-w-lg font-sans text-base leading-relaxed text-ink/50">{content.body}</p>
        <Link to="/" className="mt-3 bg-brown px-8 py-4 font-sans text-sm font-semibold text-cream transition-opacity hover:opacity-90">Voltar para o início</Link>
      </div>
    </section>
  );
}
