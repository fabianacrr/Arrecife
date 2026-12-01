import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PRODUCTS, money } from "@/lib/catalog";

export default function FeaturedProducts() {
  return (
    <section className="editorial-section defer-render bg-cream">
      <div className="mb-8 grid gap-5 border-b border-ink/15 pb-6 md:mb-12 md:grid-cols-2 md:items-end md:pb-8">
        <div>
          <span className="editorial-eyebrow text-brown">Seleção do ateliê</span>
          <h2 className="mt-3 font-heading text-4xl font-normal leading-none text-ink md:text-6xl">Novos objetos</h2>
        </div>
        <div className="flex items-end justify-between gap-6 md:justify-end">
          <p className="max-w-xs font-sans text-[10px] leading-5 text-ink/50 md:text-right md:text-xs">Peças numeradas, produzidas em pequenos lotes e finalizadas individualmente.</p>
          <Link to="/produtos" className="editorial-rule-link shrink-0 text-ink">Ver todos <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </div>

      <div data-reveal-group className="grid grid-cols-2 gap-x-2.5 gap-y-8 md:grid-cols-4 md:gap-x-4 md:gap-y-12">
        {[...PRODUCTS].reverse().slice(0, 4).map((product, index) => (
          <article data-reveal key={product.id} className="product-card group min-w-0">
            <Link to={`/produto/${product.id}`} className="relative block overflow-hidden bg-tan">
              <img loading="lazy" decoding="async" src={product.image} alt={product.name} className="aspect-[3/4] w-full object-cover" />
              <span className="absolute left-3 top-3 font-sans text-[8px] font-semibold uppercase tracking-[0.15em] text-cream mix-blend-difference md:left-4 md:top-4 md:text-[9px]">0{index + 1}</span>
            </Link>
            <div className="mt-3 flex items-start justify-between gap-2 md:mt-4">
              <div className="min-w-0">
                <Link to={`/produto/${product.id}`}><h3 className="line-clamp-1 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-ink md:text-xs">{product.name}</h3></Link>
                <p className="mt-1 font-heading text-sm italic text-ink/50 md:text-base">{product.collection}</p>
              </div>
              <span className="shrink-0 font-sans text-[9px] text-ink/70 md:text-xs">{money(product.price)}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
