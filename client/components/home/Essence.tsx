import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_ASSETS } from "@/lib/brand-assets";

export default function Essence() {
  return (
    <section data-reveal className="editorial-section bg-cream">
      <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-5">
          <Link to="/produto/quebra-nozes" aria-label="Conhecer o Quebra-Nozes" className="block overflow-hidden">
            <img
              loading="lazy"
              decoding="async"
              src={BRAND_ASSETS.quebraNozesDupla}
              alt="Dupla de Quebra-Nozes ArRECIFE"
              className="aspect-[4/5] w-full object-cover grayscale-[12%] transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)] hover:scale-[1.02]"
            />
          </Link>
          <span className="absolute bottom-0 right-0 bg-cream px-4 py-3 font-sans text-[8px] uppercase tracking-[0.18em] text-ink/55 md:px-6 md:py-4 md:text-[10px]">
            Afeto · Cor · Forma
          </span>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <span className="editorial-eyebrow text-brown">A essência ArRECIFE</span>
          <h2 className="mt-5 max-w-2xl font-heading text-[2.55rem] font-normal leading-[0.95] tracking-[-0.025em] text-ink md:text-6xl lg:text-7xl">
            Para levar com você e fazer parte da sua <em className="font-normal text-brown">história.</em>
          </h2>
          <div className="mt-7 grid gap-5 border-t border-ink/15 pt-6 md:grid-cols-2 md:gap-8 lg:mt-10">
            <p className="font-sans text-[11px] leading-5 text-ink/60 md:text-sm md:leading-6">
              Criamos objetos afetivos que transformam pequenas ideias em presentes cheios de personalidade.
            </p>
            <p className="font-sans text-[11px] leading-5 text-ink/60 md:text-sm md:leading-6">
              Da modelagem à impressão 3D, cada detalhe é pensado com cuidado, criatividade e carinho.
            </p>
          </div>
          <Link to="/sobre" className="editorial-rule-link mt-7 text-ink md:mt-9">
            Conheça nossa história <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
