import { type FormEvent } from "react";
import { ArrowRight, MessageCircle, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/catalog";
import { whatsappUrl } from "@/lib/contact";

function createOrderNumber() {
  return `AR-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
}

export function CheckoutPage() {
  const { items, subtotal } = useCart();

  const sendToWhatsApp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const orderNumber = createOrderNumber();
    const itemLines = items.flatMap((item, index) => [
      `${index + 1}. ${item.name}`,
      `   Quantidade: ${item.quantity}`,
      `   Valor unitário: ${money(item.price)}`,
      `   Subtotal: ${money(item.price * item.quantity)}`,
    ]);
    const message = [
      "Olá, ArRECIFE! Gostaria de confirmar este pedido:",
      "",
      `Pedido: ${orderNumber}`,
      `Nome: ${name}`,
      `WhatsApp: ${phone}`,
      ...(email ? [`E-mail: ${email}`] : []),
      "",
      "Produtos:",
      ...itemLines,
      "",
      `Total dos produtos: ${money(subtotal)}`,
      "Entrega: a confirmar",
      "Pagamento: a combinar com a equipe ArRECIFE",
    ].join("\n");

    localStorage.setItem(
      "arrecife-whatsapp-order",
      JSON.stringify({ orderNumber, name, phone, email, items, subtotal, createdAt: new Date().toISOString() }),
    );
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  if (!items.length)
    return (
      <section className="px-4 py-24 text-center md:px-12">
        <span className="editorial-eyebrow text-brown">Finalização</span>
        <h1 className="mt-4 font-heading text-5xl">Seu carrinho está vazio.</h1>
        <Link to="/produtos" className="editorial-rule-link mt-8 text-ink">
          Escolher produtos <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    );

  return (
    <section className="px-3 py-10 md:px-12 md:py-16 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="border-y border-ink/10 py-3 font-sans text-[8px] font-semibold uppercase tracking-[0.12em] text-brown md:text-[10px]">
          Carrinho&nbsp;&nbsp;→&nbsp;&nbsp;Finalização pelo WhatsApp
        </div>

        <div className="mt-9 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <div>
            <span className="editorial-eyebrow text-brown">Finalização</span>
            <h1 className="mt-3 font-heading text-5xl font-normal leading-none md:text-7xl">Seu pedido</h1>

            <div className="mt-8 border-t border-ink/15">
              {items.map((item) => (
                <article key={item.productId} className="grid grid-cols-[70px_1fr_auto] gap-3 border-b border-ink/15 py-4 md:grid-cols-[90px_1fr_auto] md:gap-5">
                  <img src={item.image} alt={item.name} className="aspect-square w-full object-cover" />
                  <div className="min-w-0">
                    <h2 className="font-sans text-[10px] font-semibold uppercase tracking-[0.06em] md:text-xs">{item.name}</h2>
                    <p className="mt-2 font-sans text-[9px] text-ink/50 md:text-[11px]">Quantidade: {item.quantity}</p>
                    <p className="mt-1 font-sans text-[9px] text-ink/50 md:text-[11px]">Unitário: {money(item.price)}</p>
                  </div>
                  <strong className="font-sans text-[10px] font-normal md:text-xs">{money(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>

            <Link to="/produtos" className="mt-5 inline-flex items-center gap-2 border-b border-ink/30 pb-1 font-sans text-[9px] font-semibold uppercase tracking-[0.1em]">
              <Plus className="h-3.5 w-3.5" /> Adicionar mais produtos
            </Link>

            <div className="mt-8 space-y-4 border-y border-ink/15 py-5 font-sans text-[10px] md:text-xs">
              <div className="flex justify-between"><span className="text-ink/50">Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-ink/50">Entrega</span><span>A confirmar</span></div>
              <div className="flex justify-between border-t border-ink/10 pt-4 text-xs font-semibold md:text-sm"><span>Total dos produtos</span><span>{money(subtotal)}</span></div>
            </div>
          </div>

          <aside className="h-fit bg-tan p-5 md:p-8">
            <div className="flex items-center gap-3 text-forest">
              <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
              <h2 className="font-heading text-2xl md:text-3xl">Finalização pelo WhatsApp</h2>
            </div>
            <p className="mt-4 font-sans text-[10px] leading-5 text-ink/55 md:text-xs md:leading-6">
              Você poderá confirmar disponibilidade, entrega e formas de pagamento diretamente com nossa equipe.
            </p>

            <form onSubmit={sendToWhatsApp} className="mt-7 grid gap-6">
              <label className="font-sans text-[8px] font-semibold uppercase tracking-[0.1em]">
                Nome completo
                <input name="name" required autoComplete="name" placeholder="Digite seu nome" className="mt-2 w-full border-b border-ink/30 bg-transparent py-2.5 font-sans text-xs font-normal normal-case outline-none focus:border-brown" />
              </label>
              <label className="font-sans text-[8px] font-semibold uppercase tracking-[0.1em]">
                WhatsApp
                <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" className="mt-2 w-full border-b border-ink/30 bg-transparent py-2.5 font-sans text-xs font-normal normal-case outline-none focus:border-brown" />
              </label>
              <label className="font-sans text-[8px] font-semibold uppercase tracking-[0.1em]">
                E-mail <span className="font-normal text-ink/35">(opcional)</span>
                <input name="email" type="email" autoComplete="email" placeholder="Seu melhor e-mail" className="mt-2 w-full border-b border-ink/30 bg-transparent py-2.5 font-sans text-xs font-normal normal-case outline-none focus:border-brown" />
              </label>
              <button className="mt-2 flex w-full items-center justify-between bg-ink px-5 py-4 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-cream transition-colors duration-500 hover:bg-forest">
                Enviar pedido <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
            <p className="mt-4 text-center font-sans text-[8px] uppercase leading-4 tracking-[0.08em] text-ink/45">
              Nenhuma cobrança será realizada nesta etapa.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
