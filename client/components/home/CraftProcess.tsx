import { BRAND_ASSETS } from "@/lib/brand-assets";
import { Link } from "react-router-dom";

const STEPS = [
  { number: "01", title: "Ideia", description: "Tudo começa com uma lembrança, uma celebração ou uma intenção especial.", image: BRAND_ASSETS.quebraNozesLista, productId: "quebra-nozes" },
  { number: "02", title: "Modelagem", description: "A ideia ganha forma digital, proporção e os detalhes que definem sua personalidade.", image: BRAND_ASSETS.bonecoNatalinoNoel, productId: "mini-bonecos-natalinos" },
  { number: "03", title: "Impressão", description: "A peça é produzida camada por camada em impressão 3D, com tempo e precisão.", image: BRAND_ASSETS.presepioNatal, productId: "presepio-de-natal" },
  { number: "04", title: "Cuidado", description: "Cada objeto é revisado e preparado com carinho antes de chegar até você.", image: BRAND_ASSETS.trioRenas, productId: "trio-de-renas" },
];

export default function CraftProcess() {
  return (
    <section className="editorial-section defer-render bg-ink text-cream">
      <div className="grid gap-7 md:grid-cols-2 md:items-end">
        <div>
          <span className="editorial-eyebrow text-tan">Feito pela ArRECIFE</span>
          <h2 className="mt-3 max-w-xl font-heading text-4xl font-normal leading-[0.95] md:text-6xl">Da ideia à forma.</h2>
        </div>
        <p className="max-w-sm font-sans text-[10px] leading-5 text-cream/55 md:justify-self-end md:text-xs">Design, tecnologia e afeto se encontram em um processo cuidadoso de criação e impressão 3D.</p>
      </div>

      <div data-process-progress className="process-track process-dark relative mt-10 w-full pt-6 md:mt-16">
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-9 md:grid-cols-4 md:gap-4">
          {STEPS.map((step) => (
            <article key={step.number} className="min-w-0">
              <Link to={`/produto/${step.productId}`} aria-label={`Conhecer a peça: ${step.title}`} className="block overflow-hidden">
                <img loading="lazy" decoding="async" src={step.image} alt={step.title} className="aspect-[4/5] w-full object-cover grayscale-[18%] transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)] hover:scale-[1.02]" />
              </Link>
              <div className="mt-4 border-t border-cream/15 pt-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-heading text-xl font-normal md:text-3xl">{step.title}</h3>
                  <span className="font-sans text-[8px] tracking-[0.15em] text-tan md:text-[10px]">{step.number}</span>
                </div>
                <p className="mt-2 line-clamp-3 max-w-xs font-sans text-[9px] leading-4 text-cream/50 md:text-xs md:leading-5">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
