import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_ASSETS } from "@/lib/brand-assets";

const HERO_IMAGE = BRAND_ASSETS.bonecoNatalinoNoel;

export default function Hero() {
  return (
    <section className="grid min-h-[68svh] grid-cols-[0.92fr_1.08fr] overflow-hidden bg-cream md:min-h-[78svh] lg:min-h-[calc(100svh-114px)] lg:grid-cols-[0.82fr_1.18fr]">
      <div className="relative z-10 flex min-w-0 flex-col justify-between px-3 pb-5 pt-8 text-ink md:px-12 md:pb-12 md:pt-14 lg:px-20 lg:pb-16 lg:pt-20">
        <div className="hero-reveal flex items-center gap-2 [animation-delay:60ms] md:gap-3">
          <span className="h-px w-8 bg-brown" />
          <span className="font-sans text-[7px] font-bold uppercase tracking-[0.12em] text-brown md:text-[10px] md:tracking-[0.2em]">
            Coleção 01 · 2026
          </span>
        </div>

        <div className="max-w-xl">
          <span className="hero-reveal font-sans text-[7px] font-bold uppercase tracking-[0.1em] text-brown [animation-delay:100ms] md:text-[10px] md:tracking-[0.2em]">
            Design afetivo · Impressão 3D
          </span>
          <h1 className="hero-reveal mt-3 font-heading text-[clamp(1.8rem,8.6vw,3.5rem)] font-normal leading-[0.86] tracking-[-0.035em] [animation-delay:190ms] md:mt-5 md:text-[clamp(3.6rem,7vw,6rem)] lg:mt-6 lg:text-[clamp(4.5rem,6.5vw,7.5rem)]">
            Pequenas ideias.
            <br />
            Grandes
            <br />
            <em className="font-normal">xodós.</em>
          </h1>
          <p className="hero-reveal mt-4 line-clamp-3 max-w-sm font-sans text-[9px] leading-4 text-ink/55 [animation-delay:290ms] md:mt-7 md:text-xs md:leading-5 lg:mt-9 lg:text-sm lg:leading-6">
            Objetos autorais criados para levar carinho, memória e um pedacinho
            da ArRECIFE para dentro da sua casa.
          </p>
          <div className="hero-reveal mt-5 flex items-center gap-6 [animation-delay:390ms] md:mt-8 lg:mt-10">
            <Link
              to="/produtos"
              className="editorial-rule-link text-[8px] text-ink md:text-[10px]"
            >
              Descobrir objetos <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="hidden font-heading text-sm italic text-ink/45 md:block">
              Edições limitadas
            </span>
          </div>
        </div>

        <div className="hero-reveal mt-6 flex items-center justify-between border-t border-ink/15 pt-3 [animation-delay:480ms] md:mt-10 md:pt-4">
          <span className="font-sans text-[7px] uppercase tracking-[0.12em] text-ink/45 md:text-[8px] md:tracking-[0.18em]">
            Recife · Brasil
          </span>
          <ArrowDownRight className="h-4 w-4" strokeWidth={1.25} />
        </div>
      </div>

      <div className="relative min-w-0 overflow-hidden bg-[#dfe5ef]">
        <Link
          to="/produto/mini-bonecos-natalinos"
          aria-label="Conhecer os Mini Bonecos Natalinos"
          className="hero-vase absolute inset-0 flex items-center justify-center lg:-inset-y-[18%] lg:inset-x-0 lg:block"
        >
          <img
            src={HERO_IMAGE}
            alt="Boneco de Papai Noel da ArRECIFE"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[center_48%]"
          />
          <span className="absolute bottom-[19%] right-5 hidden max-w-[170px] border-l border-cream/60 pl-4 font-sans text-[9px] uppercase leading-4 tracking-[0.15em] text-cream lg:block">
            Criado com carinho
            <br />
            Produzido em impressão 3D
          </span>
        </Link>
      </div>
    </section>
  );
}
