import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const SHOP_LINKS = [
  { label: "Produtos", to: "/produtos" },
  { label: "Coleções", to: "/colecoes" },
  { label: "Sob medida", to: "/personalizados" },
];

const BRAND_LINKS = [
  { label: "A ArRECIFE", to: "/sobre" },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <nav aria-label={title} className="min-w-0">
      <p className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-cream/60 md:text-xs">
        {title}
      </p>
      <div className="mt-3 flex flex-col gap-2 md:mt-4 md:gap-3">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="w-fit font-sans text-[11px] text-tan transition-colors duration-500 hover:text-cream md:text-sm"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink px-3 py-8 text-cream md:px-12 md:py-14 lg:px-20">
      <div className="grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-[1.5fr_1fr_1fr_1.2fr] md:gap-8">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="inline-flex flex-col" aria-label="ArRECIFE — início">
            <span className="font-heading text-3xl font-semibold leading-none tracking-[0.09em] md:text-4xl">ArRECIFE</span>
            <span className="mt-1 font-sans text-[6px] uppercase tracking-[0.38em] text-tan/60">Pernambuco</span>
          </Link>
          <p className="mt-4 max-w-xs font-heading text-base italic leading-relaxed text-tan/70 md:mt-6 md:text-xl">
            Objetos com memória, feitos para permanecer.
          </p>
        </div>

        <FooterLinks title="Comprar" links={SHOP_LINKS} />
        <FooterLinks title="Conhecer" links={BRAND_LINKS} />

        <div className="col-span-2 border-t border-cream/10 pt-5 md:col-span-1 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-cream/60 md:text-xs">
            Fale com o ateliê
          </p>
          <Link
            to="/personalizados"
            className="mt-3 inline-flex items-center gap-2 rounded border border-cream/25 px-3 py-2 font-sans text-[11px] text-cream transition-colors duration-500 hover:bg-cream hover:text-brown md:mt-4 md:text-sm"
          >
            Iniciar um projeto
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-cream/10 pt-4 md:mt-10 md:pt-5">
        <p className="font-sans text-[9px] text-tan/70 md:text-xs">
          © {new Date().getFullYear()} ArRECIFE · Pernambuco
        </p>
        <div className="flex items-center gap-4">
          <Link
            to="/carrinho"
            className="font-sans text-[10px] font-semibold text-tan transition-colors duration-500 hover:text-cream md:text-xs"
          >
            Ver carrinho
          </Link>
        </div>
      </div>
    </footer>
  );
}
