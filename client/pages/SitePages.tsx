import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Heart,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { PRODUCTS, money, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import MobileFilterDrawer from "@/components/catalog/MobileFilterDrawer";
import AnimatedMap from "@/components/motion/AnimatedMap";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { toast } from "sonner";

const collections = [
  {
    name: "Natal Afetivo",
    text: "Personagens e mensagens que transformam a celebração em memória.",
    image: BRAND_ASSETS.arvoreNatal,
    slug: "natal-afetivo",
  },
  {
    name: "Mesa & Afeto",
    text: "Objetos lúdicos para receber, presentear e guardar com carinho.",
    image: BRAND_ASSETS.copoMonster,
    slug: "mesa-afeto",
  },
  {
    name: "Fé & Memória",
    text: "Símbolos de afeto reinterpretados pelo design e pela impressão 3D.",
    image: BRAND_ASSETS.presepioNatalDourado,
    slug: "fe-memoria",
  },
];

function PageEyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span className={`editorial-eyebrow ${light ? "text-tan" : "text-brown"}`}>
      {children}
    </span>
  );
}

export function ProductCard({
  product,
  index,
}: {
  product: Product;
  index?: number;
}) {
  return (
    <article data-reveal className="product-card group min-w-0">
      <Link
        to={`/produto/${product.id}`}
        className="relative block overflow-hidden bg-tan"
      >
        <img
          loading="lazy"
          decoding="async"
          src={product.image}
          alt={product.name}
          className="aspect-[3/4] w-full object-cover"
        />
        {typeof index === "number" && (
          <span className="absolute left-3 top-3 font-sans text-[8px] font-semibold tracking-[0.15em] text-cream mix-blend-difference md:left-4 md:top-4">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </Link>
      <div className="mt-3 flex items-start justify-between gap-2 md:mt-4">
        <div className="min-w-0">
          <Link to={`/produto/${product.id}`}>
            <h3 className="line-clamp-1 font-sans text-[10px] font-semibold uppercase tracking-[0.07em] md:text-xs">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 font-heading text-sm italic text-ink/45 md:text-base">
            {product.collection}
          </p>
        </div>
        <strong className="shrink-0 font-sans text-[9px] font-normal text-ink/70 md:text-xs">
          A partir de {money(product.price)}
        </strong>
      </div>
    </article>
  );
}

export function AboutPage() {
  return (
    <>
      <section className="relative min-h-[72svh] overflow-hidden bg-ink text-cream">
        <img
          src={BRAND_ASSETS.anjoNatal}
          alt="Anjo de Natal ArRECIFE"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/20" />
        <div className="relative z-10 flex min-h-[72svh] flex-col justify-end px-4 py-10 md:px-12 md:py-16 lg:px-20">
          <PageEyebrow light>A casa ArRECIFE</PageEyebrow>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-normal leading-[0.88] tracking-[-0.03em] md:text-8xl">
            Objetos autorais criados para guardar histórias.
          </h1>
        </div>
      </section>

      <section className="editorial-section">
        <div data-reveal className="grid gap-9 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <PageEyebrow>Nossa história</PageEyebrow>
            <h2 className="mt-5 font-heading text-4xl font-normal leading-[0.95] md:text-6xl">
              Design, tecnologia e carinho em cada detalhe.
            </h2>
            <p className="mt-7 max-w-lg font-sans text-xs leading-6 text-ink/55 md:text-sm md:leading-7">
              A ArRECIFE nasceu para transformar ideias em objetos cheios de
              personalidade. Cada peça é modelada digitalmente, produzida em
              impressão 3D e cuidada de perto para chegar até você como um
              objeto cheio de significado.
            </p>
          </div>
          <img
            loading="lazy"
            decoding="async"
            src={BRAND_ASSETS.trioRenas}
            alt="Trio de Renas ArRECIFE"
            className="aspect-[4/5] w-full object-cover lg:col-span-6 lg:col-start-7"
          />
        </div>
      </section>

      <section className="overflow-hidden bg-brown px-4 py-16 text-cream md:px-12 md:py-24 lg:px-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="editorial-eyebrow text-tan">Manifesto ArRECIFE</p>
            <blockquote
              data-split-reveal
              className="mt-5 max-w-3xl font-heading text-4xl font-normal leading-[0.95] md:text-6xl"
            >
              Criar é transformar memória, matéria e intenção em objetos que permanecem.
            </blockquote>

            <div data-reveal className="mt-10 border-t border-cream/20 pt-6">
              <span className="editorial-eyebrow text-tan">Criada em Pernambuco</span>
              <h2 className="mt-3 font-heading text-3xl font-normal md:text-5xl">Nosso jeito de criar.</h2>
              <div className="mt-6 grid grid-cols-3 gap-3 font-sans text-[9px] leading-4 text-cream/60 md:gap-6 md:text-xs md:leading-5">
                <p><strong className="block text-cream">Ideia & Modelagem</strong><span className="mt-1 block">O conceito ganha forma com desenho e personalidade.</span></p>
                <p><strong className="block text-cream">Impressão 3D</strong><span className="mt-1 block">Cada detalhe nasce camada por camada.</span></p>
                <p><strong className="block text-cream">Cuidado & Entrega</strong><span className="mt-1 block">Cada objeto é finalizado com atenção.</span></p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <AnimatedMap dark />
          </div>
        </div>
      </section>
    </>
  );
}

export function CollectionsPage() {
  return (
    <>
      <section className="px-4 pb-10 pt-14 text-center md:px-12 md:pb-16 md:pt-24">
        <PageEyebrow>Afeto em capítulos</PageEyebrow>
        <h1 className="mt-4 font-heading text-5xl font-normal tracking-[-0.03em] md:text-8xl">
          Coleções
        </h1>
        <p className="mx-auto mt-5 max-w-md font-sans text-[11px] leading-5 text-ink/50 md:text-sm md:leading-6">
          Objetos criados para celebrar, presentear e guardar boas memórias.
        </p>
      </section>
      <section className="grid gap-px bg-ink md:grid-cols-3">
        {collections.map((collection, index) => (
          <Link
            to={`/colecoes/${collection.slug}`}
            key={collection.name}
            className="group relative flex min-h-[62svh] items-end overflow-hidden bg-ink p-5 text-cream md:min-h-[78svh] md:p-8"
          >
            <img
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              src={collection.image}
              alt={collection.name}
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.025] group-hover:opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
            <div className="relative z-10 w-full border-t border-cream/40 pt-4">
              <span className="font-sans text-[8px] tracking-[0.18em]">
                0{index + 1}
              </span>
              <h2 className="mt-2 font-heading text-4xl font-normal md:text-6xl">
                {collection.name}
              </h2>
              <p className="mt-2 max-w-xs font-sans text-[10px] leading-5 text-cream/65 md:text-xs">
                {collection.text}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}

export function ProductsPage() {
  const { slug } = useParams();
  const collectionFromSlug: Record<string, string> = {
    "natal-afetivo": "Natal Afetivo",
    "mesa-afeto": "Mesa & Afeto",
    "fe-memoria": "Fé & Memória",
    personalizados: "Personalizados",
  };
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState(
    () => collectionFromSlug[slug ?? ""] ?? "Todos",
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(
    () => setCollection(collectionFromSlug[slug ?? ""] ?? "Todos"),
    [slug],
  );
  const filtered = useMemo(
    () =>
      [...PRODUCTS].reverse().filter(
        (product) =>
          (collection === "Todos" || product.collection === collection) &&
          product.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, collection],
  );

  return (
    <>
      <section className="px-3 pb-7 pt-12 md:px-12 md:pb-10 md:pt-20 lg:px-20">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <PageEyebrow>Todos os objetos</PageEyebrow>
            <h1 className="mt-3 font-heading text-5xl font-normal leading-none tracking-[-0.03em] md:text-8xl">
              Catálogo
            </h1>
          </div>
          <p className="max-w-sm font-sans text-[10px] leading-5 text-ink/50 md:justify-self-end md:text-right md:text-sm md:leading-6">
            Uma curadoria de objetos autorais produzidos em impressão 3D no nosso
            ateliê.
          </p>
        </div>
      </section>

      <section className="sticky top-[98px] z-30 border-y border-ink/10 bg-cream/95 px-3 py-3 backdrop-blur-md md:top-[114px] md:px-12 lg:px-20">
        <div className="flex items-center justify-between gap-4">
          <div className="hidden items-center gap-6 md:flex">
            {["Todos", "Natal Afetivo", "Mesa & Afeto", "Fé & Memória", "Personalizados"].map(
              (item) => (
                <button
                  type="button"
                  onClick={() => setCollection(item)}
                  key={item}
                  className={`font-sans text-[10px] font-semibold uppercase tracking-[0.12em] ${collection === item ? "text-brown underline underline-offset-4" : "text-ink/45 hover:text-ink"}`}
                >
                  {item}
                </button>
              ),
            )}
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] md:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filtrar
          </button>
          <label className="flex min-w-0 items-center gap-2 border-b border-ink/25 pb-1">
            <Search className="h-3.5 w-3.5" strokeWidth={1.5} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar"
              className="w-28 bg-transparent font-sans text-[10px] outline-none placeholder:text-ink/35 md:w-48 md:text-xs"
            />
          </label>
        </div>
      </section>
      <MobileFilterDrawer
        open={filtersOpen}
        value={collection}
        onChange={setCollection}
        onClose={() => setFiltersOpen(false)}
      />

      <section className="px-3 py-8 md:px-12 md:py-14 lg:px-20">
        <div className="mb-5 flex items-center justify-between font-sans text-[9px] uppercase tracking-[0.12em] text-ink/45 md:mb-8 md:text-[10px]">
          <span>{filtered.length} objetos</span>
          <span>Ordenar: destaque</span>
        </div>
        <div
          data-reveal-group
          className="grid grid-cols-2 gap-x-2.5 gap-y-9 md:grid-cols-4 md:gap-x-4 md:gap-y-14"
        >
          {filtered.map((product, index) => (
            <ProductCard product={product} index={index} key={product.id} />
          ))}
        </div>
        {!filtered.length && (
          <p className="py-20 text-center font-heading text-2xl italic text-ink/45">
            Nenhuma peça encontrada.
          </p>
        )}
      </section>

      <section className="bg-brown px-4 py-16 text-center text-cream md:px-12 md:py-24">
        <PageEyebrow light>Ateliê sob medida</PageEyebrow>
        <h2 className="mx-auto mt-4 max-w-2xl font-heading text-4xl font-normal leading-[0.95] md:text-6xl">
          Uma peça pensada para o seu espaço.
        </h2>
        <Link
          to="/personalizados"
          className="editorial-rule-link mt-7 text-cream"
        >
          Iniciar um projeto <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </>
  );
}

export function ProductPage() {
  const { id = "vaso-raizes" } = useParams();
  const product = PRODUCTS.find((item) => item.id === id) ?? PRODUCTS[0];
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [image, setImage] = useState(product.image);
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("arrecife-favorites") ?? "[]",
      ).includes(product.id);
    } catch {
      return false;
    }
  });
  const { addItem } = useCart();
  const gallery = [
    product.image,
    ...(product.gallery ?? []),
    ...PRODUCTS.filter((item) => item.id !== product.id)
      .slice(0, 3)
      .map((item) => item.image),
  ];

  useEffect(() => {
    setImage(product.image);
    setQty(1);
    setSelectedVariant(product.variants[0]);
    try {
      setSaved(
        JSON.parse(localStorage.getItem("arrecife-favorites") ?? "[]").includes(
          product.id,
        ),
      );
    } catch {
      setSaved(false);
    }
  }, [product.id, product.image, product.variants]);

  const toggleSaved = () => {
    let favorites: string[] = [];
    try {
      favorites = JSON.parse(
        localStorage.getItem("arrecife-favorites") ?? "[]",
      );
    } catch {
      favorites = [];
    }
    const next = favorites.includes(product.id)
      ? favorites.filter((id) => id !== product.id)
      : [...favorites, product.id];
    localStorage.setItem("arrecife-favorites", JSON.stringify(next));
    setSaved(next.includes(product.id));
    toast.success(
      next.includes(product.id)
        ? "Objeto salvo nos favoritos"
        : "Objeto removido dos favoritos",
    );
  };

  return (
    <>
      <section className="px-3 py-4 md:px-12 md:py-10 lg:px-20">
        <p className="mb-4 truncate font-sans text-[8px] uppercase tracking-[0.14em] text-ink/40 md:mb-8 md:text-[10px]">
          Início / Objetos / {product.name}
        </p>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="grid min-w-0 grid-cols-[54px_1fr] gap-2.5 md:grid-cols-[78px_1fr] md:gap-4 lg:col-span-7">
            <div className="flex flex-col gap-2 md:gap-3">
              {gallery.map((src, index) => (
                <button
                  type="button"
                  key={`${src}-${index}`}
                  onClick={() => setImage(src)}
                  className={`border ${image === src ? "border-brown" : "border-transparent"}`}
                >
                  <img
                    src={src}
                    alt=""
                    className="aspect-[3/4] w-full object-cover"
                  />
                </button>
              ))}
            </div>
            <div className="overflow-hidden bg-tan">
              <img
                src={image}
                alt={product.name}
                className="aspect-[3/4] h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-8">
            <PageEyebrow>{product.collection}</PageEyebrow>
            <h1 className="mt-4 font-heading text-4xl font-normal leading-[0.95] tracking-[-0.02em] md:text-6xl">
              {product.name}
            </h1>
            <p className="mt-4 font-sans text-sm text-brown md:text-base">
              {money(selectedVariant.price)}
            </p>
            <p className="mt-7 border-t border-ink/15 pt-6 font-sans text-[11px] leading-6 text-ink/55 md:text-sm md:leading-7">
              {product.description} Cada peça é produzida e finalizada
              individualmente em nosso ateliê.
            </p>
            <ul className="mt-6 space-y-2 font-sans text-[10px] text-ink/55 md:text-xs">
              {[
                "Produzido em impressão 3D",
                "Material: PLA",
                "Criado e finalizado pela ArRECIFE",
              ].map((item) => (
                <li key={item}>
                  <Check className="mr-2 inline h-3.5 w-3.5 text-brown" />
                  {item}
                </li>
              ))}
            </ul>

            <fieldset className="mt-7">
              <legend className="mb-3 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/55">
                Escolha o tamanho ou conjunto
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {product.variants.map((variant) => (
                  <button
                    type="button"
                    key={variant.id}
                    aria-pressed={selectedVariant.id === variant.id}
                    onClick={() => {
                      setSelectedVariant(variant);
                      setQty((current) => Math.max(variant.minQuantity ?? 1, current));
                    }}
                    className={`min-h-14 border px-3 py-2 text-left font-sans text-[9px] leading-4 transition-colors duration-500 md:text-[10px] ${
                      selectedVariant.id === variant.id
                        ? "border-ink bg-ink text-cream"
                        : "border-ink/20 hover:border-brown"
                    }`}
                  >
                    <span className="block">{variant.label}</span>
                    <span className="mt-1 block opacity-70">{money(variant.price)}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 grid grid-cols-[auto_1fr] border border-ink/20">
              <div className="flex items-center border-r border-ink/20">
                <button
                  type="button"
                  aria-label="Diminuir quantidade"
                  className="p-3"
                  onClick={() => setQty(Math.max(selectedVariant.minQuantity ?? 1, qty - 1))}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center font-sans text-xs">{qty}</span>
                <button
                  type="button"
                  aria-label="Aumentar quantidade"
                  className="p-3"
                  onClick={() => setQty(qty + 1)}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  addItem(
                    {
                      productId: selectedVariant.id,
                      name: `${product.name} · ${selectedVariant.label}`,
                      price: selectedVariant.price,
                      image: product.image,
                    },
                    qty,
                  );
                  toast.success(
                    `${qty} ${qty > 1 ? "itens adicionados" : "item adicionado"} ao carrinho`,
                  );
                }}
                className="bg-ink px-4 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-cream transition-colors duration-500 hover:bg-brown"
              >
                Adicionar à seleção
              </button>
            </div>
            <button
              type="button"
              onClick={toggleSaved}
              aria-pressed={saved}
              className="mt-3 flex w-full items-center justify-center gap-2 border-b border-ink/20 py-3 font-sans text-[9px] font-semibold uppercase tracking-[0.1em]"
            >
              <Heart
                className={`h-3.5 w-3.5 ${saved ? "fill-brown text-brown" : ""}`}
              />
              {saved ? "Objeto salvo" : "Salvar objeto"}
            </button>

            <details className="mt-8 border-t border-ink/15 py-4">
              <summary className="cursor-pointer font-sans text-[10px] font-semibold uppercase tracking-[0.12em]">
                Entrega e devoluções
              </summary>
              <p className="mt-3 font-sans text-[10px] leading-5 text-ink/50">
                Envio protegido para todo o Brasil. Consulte o prazo informando
                seu CEP no carrinho.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="editorial-section defer-render bg-tan">
        <div data-reveal className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <PageEyebrow>Uma história para contar</PageEyebrow>
            <h2 className="mt-4 font-heading text-4xl font-normal leading-[0.95] md:text-6xl">
              A beleza mora nos detalhes.
            </h2>
            <p className="mt-6 max-w-md font-sans text-[11px] leading-6 text-ink/50 md:text-sm md:leading-7">
              Camadas, formas e cores revelam o processo de impressão 3D e dão a
              cada objeto a personalidade leve e afetiva da ArRECIFE.
            </p>
          </div>
          <img
            loading="lazy"
            decoding="async"
            src={product.image}
            alt="Detalhe da peça"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      <section className="editorial-section">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <PageEyebrow>Continue descobrindo</PageEyebrow>
            <h2 className="mt-3 font-heading text-4xl font-normal md:text-6xl">
              Objetos relacionados
            </h2>
          </div>
          <Link
            to="/produtos"
            className="editorial-rule-link hidden text-ink sm:inline-flex"
          >
            Ver catálogo <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-9 md:grid-cols-4 md:gap-4">
          {PRODUCTS.filter((item) => item.id !== product.id)
            .slice(0, 4)
            .map((item, index) => (
              <ProductCard product={item} index={index} key={item.id} />
            ))}
        </div>
      </section>
    </>
  );
}
