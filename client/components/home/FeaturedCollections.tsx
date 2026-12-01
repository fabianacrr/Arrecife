import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_ASSETS } from "@/lib/brand-assets";

const COLLECTIONS = [
  {
    title: "Natal Afetivo",
    subtitle: "Objetos para celebrar e permanecer",
    image: BRAND_ASSETS.arvoreNatal,
    to: "/colecoes/natal-afetivo",
  },
  {
    title: "Mesa & Afeto",
    subtitle: "Detalhes para compartilhar",
    image: BRAND_ASSETS.copoMonster,
    to: "/colecoes/mesa-afeto",
  },
  {
    title: "Fé & Memória",
    subtitle: "Símbolos que permanecem",
    image: BRAND_ASSETS.sagradaFamilia,
    to: "/colecoes/fe-memoria",
  },
];

export default function FeaturedCollections() {
  return (
    <section className="editorial-section defer-render bg-tan">
      <div className="mb-8 flex items-end justify-between gap-4 md:mb-12">
        <div>
          <span className="editorial-eyebrow text-brown">Presentes com significado</span>
          <h2 className="mt-3 font-heading text-4xl font-normal leading-none text-ink md:text-6xl">Coleções</h2>
        </div>
        <Link to="/colecoes" className="editorial-rule-link hidden text-ink sm:inline-flex">Ver todas <ArrowUpRight className="h-3.5 w-3.5" /></Link>
      </div>

      <div data-reveal-group className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4">
        {COLLECTIONS.map((collection, index) => (
          <Link
            data-reveal
            key={collection.title}
            to={collection.to}
            className={`group relative overflow-hidden bg-ink ${index === 0 ? "col-span-2 aspect-[16/11] md:col-span-1 md:aspect-[3/4]" : "col-span-1 aspect-[3/4]"}`}
          >
            <img loading="lazy" decoding="async" src={collection.image} alt={collection.title} className="h-full w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.025]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-cream md:p-7">
              <div>
                <span className="font-sans text-[8px] uppercase tracking-[0.16em] text-cream/65 md:text-[10px]">0{index + 1}</span>
                <h3 className="mt-1 font-heading text-2xl font-normal md:text-4xl">{collection.title}</h3>
                <p className="mt-1 font-sans text-[9px] text-cream/70 md:text-xs">{collection.subtitle}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 md:h-5 md:w-5" strokeWidth={1.25} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
