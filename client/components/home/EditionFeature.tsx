import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PRODUCTS, money } from "@/lib/catalog";

export default function EditionFeature() {
  const product =
    PRODUCTS.find((item) => item.id === "presepio-de-natal") ?? PRODUCTS[0];

  return (
    <section className="defer-render grid bg-ink text-cream lg:grid-cols-[1.2fr_0.8fr]">
      <div className="relative min-h-[58svh] overflow-hidden md:min-h-[72svh]">
        <Link to={`/produto/${product.id}`} aria-label={`Conhecer ${product.name}`} className="absolute inset-0 block">
          <img loading="lazy" decoding="async" src={product.image} alt={product.name} className="editorial-image h-full w-full scale-[1.12] object-cover object-[center_68%]" />
        </Link>
        <span className="absolute left-4 top-5 border-l border-cream/60 pl-3 font-sans text-[8px] uppercase leading-4 tracking-[0.16em] text-cream md:left-8 md:top-8 md:text-[10px]">Destaque de Natal<br />ArRECIFE</span>
      </div>
      <div data-reveal className="flex flex-col justify-between px-4 py-9 md:px-12 md:py-14 lg:px-16 lg:py-20">
        <span className="editorial-eyebrow text-tan">Objeto em foco</span>
        <div className="my-14 lg:my-0">
          <p className="font-heading text-lg italic text-cream/50">{product.collection}</p>
          <h2 className="mt-3 max-w-md font-heading text-5xl font-normal leading-[0.86] tracking-[-0.03em] md:text-7xl">{product.name}</h2>
          <p className="mt-6 max-w-sm font-sans text-[10px] leading-5 text-cream/55 md:text-xs md:leading-6">{product.description}</p>
        </div>
        <div className="flex items-end justify-between border-t border-cream/20 pt-5">
          <span className="font-sans text-[10px] text-tan md:text-xs">{money(product.price)}</span>
          <Link to={`/produto/${product.id}`} className="editorial-rule-link text-cream">Conhecer a peça <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </div>
    </section>
  );
}
