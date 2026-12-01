import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Minus, Plus, Trash2 } from "lucide-react";
import { PRODUCTS, money } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { ProductCard } from "@/pages/SitePages";
import { whatsappUrl } from "@/lib/contact";

const Section = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <section className={`px-3 py-10 md:px-12 md:py-16 lg:px-20 ${className}`}>
    {children}
  </section>
);
const Eyebrow = ({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) => (
  <span className={`editorial-eyebrow ${light ? "text-tan" : "text-brown"}`}>
    {children}
  </span>
);
const checkoutSteps = ["Carrinho", "Finalização pelo WhatsApp"];

function CheckoutProgress({ active }: { active: number }) {
  return (
    <div className="grid grid-cols-2 border-y border-ink/10 py-3">
      {checkoutSteps.map((step, index) => (
        <div
          key={step}
          className={`text-center font-sans text-[7px] font-semibold uppercase tracking-[0.08em] md:text-[10px] ${index <= active ? "text-brown" : "text-ink/25"}`}
        >
          <span className="mr-1">0{index + 1}</span>
          <span className="hidden sm:inline">{step}</span>
        </div>
      ))}
    </div>
  );
}

export function CartPage() {
  const { items, subtotal, count, updateQuantity, removeItem } = useCart();

  return (
    <>
      <Section className="pb-5 md:pb-8">
        <CheckoutProgress active={0} />
      </Section>
      <Section className="pt-5 md:pt-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Eyebrow>Sua seleção</Eyebrow>
            <h1 className="mt-3 font-heading text-5xl font-normal leading-none md:text-7xl">
              Carrinho{" "}
              <sup className="font-sans text-xs text-ink/35">{count}</sup>
            </h1>

            {items.length ? (
              <div className="mt-8 border-t border-ink/15 md:mt-12">
                {items.map((item) => (
                  <article
                    key={item.productId}
                    className="grid grid-cols-[82px_minmax(0,1fr)_auto] gap-3 border-b border-ink/15 py-5 md:grid-cols-[130px_minmax(0,1fr)_auto] md:gap-6 md:py-7"
                  >
                    <Link to={`/produto/${item.productId}`}>
                      <img
                        loading="lazy"
                        decoding="async"
                        src={item.image}
                        alt={item.name}
                        className="aspect-[3/4] w-full object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-col justify-between py-1">
                      <div>
                        <Link to={`/produto/${item.productId}`}>
                          <h2 className="font-heading text-lg leading-tight md:text-3xl">
                            {item.name}
                          </h2>
                        </Link>
                        <p className="mt-1 font-sans text-[8px] uppercase tracking-[0.12em] text-ink/40 md:text-[10px]">
                          Produção em impressão 3D
                        </p>
                      </div>
                      <div className="flex w-fit items-center border border-ink/20">
                        <button
                          type="button"
                          aria-label="Diminuir"
                          className="p-2"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center font-sans text-[9px] md:text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Aumentar"
                          className="p-2"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between py-1">
                      <button
                        type="button"
                        aria-label={`Remover ${item.name}`}
                        onClick={() => {
                          removeItem(item.productId);
                          toast.success("Item removido do carrinho");
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-ink/35" />
                      </button>
                      <strong className="whitespace-nowrap font-sans text-[9px] font-normal md:text-sm">
                        {money(item.price * item.quantity)}
                      </strong>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-10 border-y border-ink/15 py-14 text-center">
                <p className="font-heading text-3xl italic text-ink/45">
                  Sua seleção está vazia.
                </p>
                <Link
                  to="/produtos"
                  className="editorial-rule-link mt-6 text-ink"
                >
                  Descobrir objetos <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>

          <aside className="h-fit bg-tan p-5 md:p-8 lg:col-span-4 lg:mt-20">
            <Eyebrow>Resumo</Eyebrow>
            <div className="mt-6 space-y-4 border-y border-ink/15 py-5 font-sans text-[10px] md:text-xs">
              <div className="flex justify-between">
                <span className="text-ink/50">Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/50">Entrega</span>
                <span>A confirmar no WhatsApp</span>
              </div>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <span className="font-sans text-[10px] uppercase tracking-[0.12em]">
                Total
              </span>
              <strong className="font-heading text-2xl font-normal md:text-3xl">
                {money(subtotal)}
              </strong>
            </div>
            <Link
              to="/checkout"
              aria-disabled={!items.length}
              className={`mt-7 flex items-center justify-between px-4 py-4 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] ${items.length ? "bg-ink text-cream hover:bg-brown" : "pointer-events-none bg-ink/20 text-ink/35"}`}
            >
              Finalizar pelo WhatsApp <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <p className="mt-4 text-center font-sans text-[8px] uppercase tracking-[0.08em] text-forest">
              Nenhuma cobrança será realizada no site
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}

export function CheckoutPage() {
  const [sent, setSent] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const { items, subtotal, clear } = useCart();
  const fields: Array<[string, string, boolean]> = [
    ["Nome completo", "text", true],
    ["E-mail", "email", true],
    ["CPF", "text", true],
    ["Telefone", "tel", true],
    ["CEP", "text", true],
    ["Rua / Avenida", "text", true],
    ["Número", "text", true],
    ["Complemento", "text", false],
    ["Bairro", "text", true],
    ["Cidade", "text", true],
    ["Estado", "text", true],
  ];
  if (!items.length && !sent) {
    return (
      <Section>
        <div className="mx-auto max-w-xl py-16 text-center">
          <Eyebrow>Finalização</Eyebrow>
          <h1 className="mt-4 font-heading text-5xl">
            Seu carrinho está vazio.
          </h1>
          <Link to="/produtos" className="editorial-rule-link mt-8 text-ink">
            Ver catálogo <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Section>
    );
  }
  return (
    <>
      <Section className="pb-5 md:pb-8">
        <CheckoutProgress active={sent ? 3 : 1} />
      </Section>
      <Section className="pt-5">
        <div className="mx-auto max-w-4xl">
          <Eyebrow>Finalização</Eyebrow>
          <h1 className="mt-3 font-heading text-5xl font-normal md:text-7xl">
            Seus dados
          </h1>
          <p className="mt-4 font-sans text-[10px] text-ink/50 md:text-xs">
            Já possui cadastro?{" "}
            <Link to="/login" className="border-b border-ink">
              Entre na sua conta
            </Link>
            .
          </p>
          {sent ? (
            <div className="mt-10 border border-brown/30 bg-tan p-8">
              <p className="editorial-eyebrow text-brown">
                Pedido {orderNumber}
              </p>
              <h2 className="mt-3 font-heading text-3xl">Pedido recebido.</h2>
              <p className="mt-3 font-sans text-xs leading-6 text-ink/55">
                Entraremos em contato para confirmar o pagamento e o prazo de
                envio.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const number = `AR-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
                setOrderNumber(number);
                setSent(true);
                clear();
                toast.success("Pedido enviado com sucesso");
              }}
              className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px]"
            >
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                {fields.map(([label, type, required], index) => (
                  <label
                    key={label}
                    className={`font-sans text-[8px] font-semibold uppercase tracking-[0.1em] ${index === 0 || index === 1 || index === 5 ? "col-span-2" : "col-span-1"}`}
                  >
                    {label}
                    <input
                      required={required}
                      type={type}
                      className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 font-sans text-xs font-normal outline-none focus:border-brown"
                    />
                  </label>
                ))}
              </div>
              <aside className="h-fit bg-tan p-5">
                <h2 className="font-heading text-2xl">Resumo do pedido</h2>
                <p className="mt-2 font-sans text-[9px] text-ink/45">
                  {items.length} {items.length === 1 ? "item" : "itens"} ·{" "}
                  {money(subtotal)}
                </p>
                <div className="mt-5 space-y-2">
                  {[
                    "Pix — 5% de desconto",
                    "Cartão de crédito",
                    "Boleto bancário",
                  ].map((method, index) => (
                    <label
                      key={method}
                      className="flex cursor-pointer gap-3 border-b border-ink/15 py-3 font-sans text-[10px]"
                    >
                      <input
                        type="radio"
                        name="payment"
                        defaultChecked={index === 0}
                      />
                      {method}
                    </label>
                  ))}
                </div>
                <label className="mt-5 flex gap-2 font-sans text-[9px] leading-4 text-ink/50">
                  <input required type="checkbox" />
                  Concordo com os termos da compra.
                </label>
                <button className="mt-6 w-full bg-ink py-4 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-cream hover:bg-brown">
                  Enviar pedido
                </button>
                <p className="mt-3 font-sans text-[8px] leading-4 text-ink/40">
                  Nenhuma cobrança é realizada nesta etapa.
                </p>
              </aside>
            </form>
          )}
        </div>
      </Section>
    </>
  );
}

export function AccountPage() {
  const [tab, setTab] = useState("Meus pedidos");
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const tabs = [
    "Meus pedidos",
    "Favoritos",
    "Endereços",
    "Dados pessoais",
    "Sair",
  ];
  if (!user) {
    return (
      <Section>
        <div className="mx-auto max-w-xl py-16 text-center">
          <Eyebrow>Área pessoal</Eyebrow>
          <h1 className="mt-4 font-heading text-5xl">
            Entre para acessar sua conta.
          </h1>
          <Link to="/login" className="editorial-rule-link mt-8 text-ink">
            Fazer login <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Section>
    );
  }
  const selectTab = (item: string) => {
    if (item === "Sair") {
      logout();
      navigate("/");
      toast.success("Você saiu da sua conta");
      return;
    }
    setTab(item);
  };
  let favoriteIds: string[] = [];
  try {
    favoriteIds = JSON.parse(
      localStorage.getItem("arrecife-favorites") ?? "[]",
    );
  } catch {
    favoriteIds = [];
  }
  const favorites = PRODUCTS.filter((product) =>
    favoriteIds.includes(product.id),
  );
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <div>
          <Eyebrow>Área pessoal</Eyebrow>
          <nav className="mt-6 flex gap-2 overflow-x-auto lg:flex-col">
            {tabs.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => selectTab(item)}
                className={`shrink-0 border-b px-1 py-3 text-left font-sans text-[10px] uppercase tracking-[0.1em] ${tab === item ? "border-brown text-brown" : "border-ink/10 text-ink/45"}`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        <div>
          <h1 className="font-heading text-5xl font-normal md:text-7xl">
            Olá, <span className="capitalize">{user.name}</span>.
          </h1>
          <p className="mt-3 font-heading text-lg italic text-ink/45 md:text-2xl">
            Bem-vinda à sua coleção ArRECIFE.
          </p>
          {tab === "Meus pedidos" ? (
            <div className="mt-10 border-y border-ink/15 py-12">
              <h2 className="font-heading text-3xl">
                Nenhum pedido por aqui ainda.
              </h2>
              <p className="mt-3 font-sans text-xs text-ink/45">
                Quando você finalizar uma compra, o acompanhamento aparecerá
                nesta área.
              </p>
              <Link
                to="/produtos"
                className="editorial-rule-link mt-6 text-ink"
              >
                Descobrir objetos <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : tab === "Favoritos" ? (
            <div className="mt-10">
              {favorites.length ? (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
                  {favorites.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <p className="border-y border-ink/15 py-12 font-heading text-2xl italic text-ink/40">
                  Você ainda não salvou nenhum objeto.
                </p>
              )}
            </div>
          ) : (
            <div className="mt-10 border-y border-ink/15 py-12 font-heading text-2xl italic text-ink/40">
              {tab} estará disponível nesta área.
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export function DiaryPage() {
  const [category, setCategory] = useState("Todos");
  const [openArticle, setOpenArticle] = useState<number | null>(null);
  const articles = [
    "Design afetivo criado em Pernambuco",
    "Como nasce uma peça em impressão 3D",
    "Natal afetivo: cor e memória",
    "Da modelagem ao acabamento",
    "Presentes que contam histórias",
  ];
  const articleCategories = [
    "Design",
    "Bastidores",
    "Cultura",
    "Bastidores",
    "Pernambuco",
  ];
  const visibleArticles = articles
    .map((article, index) => ({
      article,
      index,
      category: articleCategories[index],
    }))
    .filter((item) => category === "Todos" || item.category === category);
  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast.success("Inscrição realizada. Bem-vinda ao universo ArRECIFE!");
  };
  return (
    <>
      <section className="px-4 pb-12 pt-16 text-center md:px-12 md:pb-20 md:pt-24">
        <Eyebrow>Afeto · Processo · Criatividade</Eyebrow>
        <h1 className="mt-4 font-heading text-6xl font-normal md:text-8xl">
          Diário ArRECIFE
        </h1>
        <p className="mx-auto mt-5 max-w-md font-heading text-lg italic text-ink/45 md:text-2xl">
          Histórias por trás de cada objeto.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {["Todos", "Cultura", "Design", "Bastidores", "Pernambuco"].map(
            (item) => (
              <button
                type="button"
                onClick={() => {
                  setCategory(item);
                  setOpenArticle(null);
                }}
                className={`border-b py-1 font-sans text-[9px] uppercase tracking-[0.1em] ${category === item ? "border-brown text-brown" : "border-transparent text-ink/40"}`}
                key={item}
              >
                {item}
              </button>
            ),
          )}
        </div>
      </section>
      <Section className="bg-tan">
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-12 md:gap-5">
          {visibleArticles.map(
            ({ article, index, category: articleCategory }, position) => {
              const image = PRODUCTS[index % PRODUCTS.length].image;
              return (
                <article
                  key={article}
                  className={`${position === 0 ? "col-span-2 md:col-span-6" : "col-span-1 md:col-span-3"}`}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={image}
                    alt={article}
                    className={`w-full object-cover ${position === 0 ? "aspect-[4/3]" : "aspect-[3/4]"}`}
                  />
                  <span className="mt-3 block font-sans text-[8px] uppercase tracking-[0.14em] text-brown">
                    {articleCategory}
                  </span>
                  <h2 className="mt-2 font-heading text-xl leading-tight md:text-3xl">
                    {article}
                  </h2>
                  {openArticle === index && (
                    <p className="mt-3 font-sans text-[10px] leading-5 text-ink/55 md:text-xs">
                      Conheça os detalhes, as escolhas e o carinho por trás
                      desta criação ArRECIFE.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setOpenArticle(openArticle === index ? null : index)
                    }
                    className="editorial-rule-link mt-4 text-ink"
                  >
                    {openArticle === index ? "Fechar" : "Ler história"}{" "}
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </article>
              );
            },
          )}
        </div>
      </Section>
      <section className="bg-brown px-4 py-16 text-center text-cream md:px-12 md:py-24">
        <Eyebrow light>Correspondências</Eyebrow>
        <h2 className="mx-auto mt-4 max-w-2xl font-heading text-4xl md:text-6xl">
          Receba histórias do ateliê.
        </h2>
        <form
          onSubmit={subscribe}
          className="mx-auto mt-7 flex max-w-md border-b border-cream/50"
        >
          <input
            required
            type="email"
            placeholder="Seu melhor e-mail"
            className="min-w-0 flex-1 bg-transparent py-3 font-sans text-xs outline-none placeholder:text-cream/45"
          />
          <button className="font-sans text-[9px] font-semibold uppercase tracking-[0.12em]">
            Inscrever <ArrowRight className="ml-2 inline h-3 w-3" />
          </button>
        </form>
      </section>
    </>
  );
}

export function PersonalizedPage() {
  const [open, setOpen] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const faqs = [
    "Qual o prazo médio de entrega?",
    "O que é necessário para iniciar?",
    "Posso acompanhar a confecção?",
    "Vocês enviam para todo o Brasil?",
  ];
  const sendRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const pieceType = String(data.get("pieceType") ?? "").trim();
    const description = String(data.get("description") ?? "").trim();
    const message = [
      "Olá, ArRECIFE! Gostaria de solicitar um projeto sob medida.",
      "",
      `Nome: ${name}`,
      `Meu WhatsApp: ${phone}`,
      `Tipo de peça: ${pieceType}`,
      "",
      "Descrição do projeto:",
      description,
    ].join("\n");

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
    setSent(true);
    toast.success("Continuando pelo WhatsApp");
  };
  return (
    <>
      <section className="grid min-h-[72svh] bg-ink text-cream lg:grid-cols-2">
        <div className="flex flex-col justify-end px-4 py-12 md:px-12 md:py-20 lg:px-20">
          <Eyebrow light>Ateliê sob medida</Eyebrow>
          <h1 className="mt-5 font-heading text-5xl font-normal leading-[0.88] md:text-8xl">
            Um objeto só seu.
          </h1>
          <p className="mt-7 max-w-sm font-sans text-[11px] leading-6 text-cream/55 md:text-sm">
            Do conceito à modelagem, transformamos sua ideia em uma peça autoral
            produzida em impressão 3D.
          </p>
        </div>
        <img
          src={PRODUCTS[5].image}
          alt="Peça personalizada ArRECIFE"
          className="h-full min-h-[45svh] w-full object-cover"
        />
      </section>
      <Section>
        <Eyebrow>Como funciona</Eyebrow>
        <div className="mt-7 grid grid-cols-2 gap-px bg-ink/15 md:grid-cols-4">
          {["Encontro", "Briefing", "Criação", "Entrega"].map((item, index) => (
            <article key={item} className="bg-cream p-5 md:p-7">
              <span className="font-sans text-[8px] tracking-[0.14em] text-brown">
                0{index + 1}
              </span>
              <h2 className="mt-8 font-heading text-2xl md:text-3xl">{item}</h2>
              <p className="mt-3 font-sans text-[9px] leading-5 text-ink/45 md:text-xs">
                Construímos cada etapa em diálogo com você.
              </p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-tan">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Solicitação de projeto</Eyebrow>
            <h2 className="mt-4 max-w-xl font-heading text-4xl leading-[0.95] md:text-6xl">
              Conte-nos o que você imagina.
            </h2>
            {sent && (
              <p className="mt-5 border-l-2 border-brown pl-4 font-sans text-xs leading-5 text-ink/60">
                Abrimos o WhatsApp da ArRECIFE com os dados do seu projeto.
                Basta conferir e enviar a mensagem.
              </p>
            )}
          </div>
          <form onSubmit={sendRequest} className="grid gap-5">
            <input
              name="name"
              required
              autoComplete="name"
              placeholder="Nome"
              className="border-b border-ink/25 bg-transparent py-3 font-sans text-xs outline-none"
            />
            <input
              name="phone"
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="WhatsApp"
              className="border-b border-ink/25 bg-transparent py-3 font-sans text-xs outline-none"
            />
            <input
              name="pieceType"
              required
              placeholder="Tipo de peça"
              className="border-b border-ink/25 bg-transparent py-3 font-sans text-xs outline-none"
            />
            <textarea
              name="description"
              required
              placeholder="Descreva seu projeto"
              className="min-h-28 border-b border-ink/25 bg-transparent py-3 font-sans text-xs outline-none"
            />
            <button className="flex items-center justify-between bg-ink px-5 py-4 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-cream">
              Continuar no WhatsApp <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </Section>
      <Section>
        <h2 className="font-heading text-4xl md:text-6xl">
          Perguntas frequentes
        </h2>
        <div className="mt-8">
          {faqs.map((question, index) => (
            <div className="border-b border-ink/15" key={question}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between py-5 text-left font-sans text-[10px] font-semibold uppercase tracking-[0.08em] md:text-xs"
              >
                {question}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-500 ${open === index ? "rotate-180" : ""}`}
                />
              </button>
              {open === index && (
                <p className="max-w-xl pb-5 font-sans text-[10px] leading-5 text-ink/50 md:text-xs">
                  Cada projeto é acompanhado de perto pelo ateliê. Após o
                  primeiro contato, enviamos cronograma e orçamento detalhados.
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
