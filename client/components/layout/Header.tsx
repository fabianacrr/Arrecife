import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";

const NAV_LINKS = [
  { label: "Coleções", to: "/colecoes" },
  { label: "Objetos", to: "/produtos" },
  { label: "A Casa", to: "/sobre" },
  { label: "Sob Medida", to: "/personalizados" },
];

function Wordmark() {
  return (
    <Link
      to="/"
      className="flex flex-col items-center leading-none"
      aria-label="ArRECIFE — início"
    >
      <span className="font-heading text-[25px] font-semibold tracking-[0.11em] text-ink md:text-[30px]">
        ArRECIFE
      </span>
      <span className="mt-0.5 font-sans text-[6px] font-semibold uppercase tracking-[0.38em] text-ink/55 md:text-[7px]">
        Pernambuco
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  const { count } = useCart();
  const previousCount = useRef(count);

  useEffect(() => {
    if (count > previousCount.current) {
      setBadgePulse(false);
      const frame = window.requestAnimationFrame(() => setBadgePulse(true));
      const timeout = window.setTimeout(() => setBadgePulse(false), 600);
      previousCount.current = count;
      return () => {
        window.cancelAnimationFrame(frame);
        window.clearTimeout(timeout);
      };
    }
    previousCount.current = count;
  }, [count]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-cream md:bg-cream/95 md:backdrop-blur-md">
      <div className="bg-ink px-3 py-2 text-center font-sans text-[8px] font-semibold uppercase tracking-[0.16em] text-cream md:text-[10px]">
        Frete cortesia para Pernambuco em pedidos acima de R$ 900
      </div>

      <div className="grid h-[66px] grid-cols-[1fr_auto_1fr] items-center border-b border-ink/10 px-3 md:h-[82px] md:px-12 lg:px-20">
        <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <NavLink
              key={`${link.label}-${link.to}`}
              to={link.to}
              className={({ isActive }) =>
                `font-sans text-[10px] font-semibold uppercase tracking-[0.12em] transition-opacity duration-500 ${isActive ? "text-brown" : "text-ink/70 hover:text-ink"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          className="justify-self-start text-ink lg:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <Wordmark />

        <div className="flex items-center justify-self-end gap-3 md:gap-5">
          <NavLink
            to="/sobre"
            className="hidden font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70 transition-opacity duration-500 hover:text-ink lg:block"
          >
            A Casa
          </NavLink>
          <NavLink
            to="/personalizados"
            className="hidden font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70 transition-opacity duration-500 hover:text-ink lg:block"
          >
            Sob Medida
          </NavLink>
          <Link to="/produtos" aria-label="Buscar">
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </Link>
          <Link
            to="/carrinho"
            aria-label={`Carrinho com ${count} itens`}
            className="relative"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.5} />
            {count > 0 && (
              <span
                className={`absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brown px-1 font-sans text-[8px] font-bold text-cream ${badgePulse ? "cart-badge-pulse" : ""}`}
              >
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[60] bg-cream transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)] ${open ? "translate-x-0" : "-translate-x-full"}`}
        aria-hidden={!open}
      >
        <div className="flex h-[66px] items-center justify-between border-b border-ink/10 px-4">
          <Wordmark />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
        <nav className="flex h-[calc(100%-66px)] flex-col justify-between px-4 py-10">
          <div className="flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <NavLink
                key={`${link.label}-${index}`}
                to={link.to}
                onClick={() => setOpen(false)}
                className="border-b border-ink/10 py-4 font-heading text-3xl text-ink"
              >
                <span className="mr-4 align-middle font-sans text-[9px] text-brown">
                  0{index + 1}
                </span>
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-end justify-between">
            <p className="max-w-[180px] font-heading text-base italic text-ink/55">
              Design afetivo criado em Pernambuco.
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
