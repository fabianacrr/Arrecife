import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { PRODUCTS, money } from "@/lib/catalog";
import AnimatedMap from "@/components/motion/AnimatedMap";

const SHOWCASE_PRODUCTS = PRODUCTS.slice(0, 4);

export function EditorialQuote() {
  return (
    <section className="overflow-hidden bg-brown px-4 py-14 text-cream md:px-12 md:py-24 lg:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-12">
        <div className="md:pr-4 lg:col-span-6">
          <span className="editorial-eyebrow text-tan">Manifesto ArRECIFE</span>
          <blockquote
            data-split-reveal
            className="mt-5 max-w-3xl font-heading text-[2.5rem] font-normal leading-[0.96] tracking-[-0.025em] md:mt-7 md:text-6xl lg:text-7xl"
          >
            Criar é transformar memória, matéria e intenção em objetos que permanecem.
          </blockquote>
          <p
            data-reveal
            className="mt-6 max-w-md font-sans text-[11px] leading-5 text-cream/65 md:text-sm md:leading-6"
          >
            Design autoral, afeto e tecnologia nascem em Pernambuco e ganham forma em objetos feitos para permanecer.
          </p>
          <div className="mt-7 h-px w-12 bg-tan/70" />
        </div>

        <div data-reveal className="mx-auto w-full max-w-[29rem] md:col-span-1 lg:col-span-5 lg:col-start-8">
          <AnimatedMap dark />
        </div>
      </div>
    </section>
  );
}

export function TerritoryFeature() {
  return (
    <section className="defer-render relative min-h-[72svh] overflow-hidden bg-ink text-cream md:min-h-[82svh]">
      <Link
        to="/produto/placa-feliz-natal"
        aria-label="Conhecer a Placa Feliz Natal"
        className="absolute inset-0"
      >
        <img
          loading="lazy"
          decoding="async"
          src={BRAND_ASSETS.placaFelizNatal}
          alt="Escultura Feliz Natal ArRECIFE"
          className="h-full w-full object-cover grayscale-[15%]"
        />
      </Link>
      <div className="pointer-events-none absolute inset-0 bg-ink/45" />
      <div data-reveal className="pointer-events-none relative z-10 flex min-h-[72svh] flex-col justify-between px-4 py-8 md:min-h-[82svh] md:px-12 md:py-12 lg:px-20">
        <div className="flex items-center justify-between border-t border-cream/45 pt-3">
          <span className="editorial-eyebrow">Criado em Pernambuco</span>
          <span className="font-sans text-[8px] uppercase tracking-[0.18em]">Design · Afeto · Tecnologia</span>
        </div>
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <h2 className="font-heading text-[4.2rem] font-normal leading-[0.78] tracking-[-0.04em] md:text-8xl lg:col-span-8 lg:text-[9rem]">Para levar<br /><em className="font-normal">com você.</em></h2>
          <p className="max-w-sm border-l border-cream/50 pl-4 font-sans text-[10px] leading-5 text-cream/70 md:text-sm md:leading-6 lg:col-span-3 lg:col-start-10">A ArRECIFE cria presentes e objetos decorativos em impressão 3D para celebrar histórias, pessoas e momentos especiais.</p>
        </div>
      </div>
    </section>
  );
}

export function SocialProof() {
  return (
    <section className="editorial-section defer-render bg-cream">
      <div className="mb-8 flex items-end justify-between gap-5 md:mb-12">
        <div>
          <span className="editorial-eyebrow text-brown">Nosso universo</span>
          <h2 className="mt-3 font-heading text-4xl font-normal leading-none md:text-6xl">Objetos ArRECIFE</h2>
        </div>
        <Link to="/produtos" className="editorial-rule-link hidden text-ink sm:inline-flex">Ver catálogo <ArrowUpRight className="h-3.5 w-3.5" /></Link>
      </div>
      <div data-reveal-group className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5 md:gap-y-12">
        {SHOWCASE_PRODUCTS.map((product) => (
          <Link
            data-reveal
            key={product.id}
            to={`/produto/${product.id}`}
            className="group min-w-0"
          >
            <figure className="overflow-hidden bg-tan">
              <img
                loading="lazy"
                decoding="async"
                src={product.image}
                alt={product.name}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.02]"
              />
            </figure>
            <div className="mt-3 border-t border-ink/15 pt-3">
              <h3 className="line-clamp-1 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-ink md:text-xs">
                {product.name}
              </h3>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="line-clamp-1 font-heading text-xs italic text-ink/45 md:text-sm">
                  {product.collection}
                </span>
                <span className="shrink-0 font-sans text-[9px] text-ink/65 md:text-[11px]">
                  {money(product.price)}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
