import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { z } from "zod";

const PRODUCT_CATALOG: Record<string, { title: string; price: number; minQuantity?: number }> = {
  "placa-feliz-natal-10": { title: "Placa Feliz Natal · 10 × 9 cm", price: 14.9 },
  "placa-feliz-natal-14": { title: "Placa Feliz Natal · 14 × 13,5 cm", price: 19.9 },
  "placa-feliz-natal-18": { title: "Placa Feliz Natal · 18 × 15 cm", price: 29.9 },
  "sagrada-familia-10": { title: "Sagrada Família · 10 cm", price: 19.9 },
  "quebra-nozes-15-unidade": { title: "Quebra-Nozes · Unidade 15,5 cm", price: 19.9 },
  "quebra-nozes-15-dupla": { title: "Quebra-Nozes · Dupla 15,5 cm", price: 34.9 },
  "quebra-nozes-21-unidade": { title: "Quebra-Nozes · Unidade 21 cm", price: 29.9 },
  "quebra-nozes-21-dupla": { title: "Quebra-Nozes · Dupla 21 cm", price: 49.9 },
  "presepio-natal-12": { title: "Presépio de Natal · 12 cm", price: 24.9 },
  "presepio-natal-20": { title: "Presépio de Natal · 20 cm", price: 34.9 },
  "trio-renas": { title: "Trio de Renas", price: 12.9 },
  "anjo-natal-14": { title: "Anjo de Natal · 14,5 cm", price: 24.9 },
  "anjo-natal-18": { title: "Anjo de Natal · 18,5 cm", price: 34.9 },
  "anjo-natal-kit": { title: "Anjo de Natal · Kit", price: 49.9 },
  "mini-boneco-6-unidade": { title: "Mini Boneco Natalino · 6 cm", price: 14.9 },
  "mini-boneco-6-atacado": { title: "Mini Boneco Natalino · 6 cm · preço 5+", price: 12.9, minQuantity: 5 },
  "arvore-natal-11": { title: "Árvore de Natal · 11 cm", price: 19.9 },
  "arvore-natal-15": { title: "Árvore de Natal · 15 cm", price: 24.9 },
  "copo-monster-porta-lata-cor-personalizada": { title: "Copo Monster · Porta-lata · cores a combinar", price: 44.9 },
  "trofeu-democracia-personalizado": { title: "Troféu Democracia · personalizado", price: 19.9 },
  "presepio-estrela-de-belem-13": { title: "Presépio Estrela de Belém · 13 cm", price: 29.9 },
  "placa-ore-e-confie-mini-jesus": { title: "Placa Ore e Confie + Mini Jesus", price: 19.9 },
  "kit-ore-e-confie-mini-jesus-bandeja": { title: "Kit Ore e Confie + Mini Jesus + Bandeja", price: 45.9 },
  "kit-ore-e-confie-mini-jesus-bandeja-porta-vela": { title: "Kit Completo Ore e Confie + Mini Jesus + Bandeja + Porta-Vela", price: 49.9 },
  "porta-doces-noel": { title: "Porta-Doces Noel", price: 149 },
  "noel-xodo": { title: "Noel Xodó", price: 179 },
  "presepio-luz-prata": { title: "Presépio Luz — Prata", price: 189 },
  "presepio-luz-dourado": { title: "Presépio Luz — Dourado", price: 199 },
  "feliz-natal": { title: "Escultura Feliz Natal", price: 119 },
  "presepio-para-levar": { title: "Presépio Para Levar", price: 159 },
};

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
});

export const checkoutSchema = z.object({
  items: z.array(cartItemSchema).min(1).max(30),
  customer: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(150),
    cpf: z
      .string()
      .transform((value) => value.replace(/\D/g, ""))
      .pipe(z.string().length(11)),
    phone: z
      .string()
      .transform((value) => value.replace(/\D/g, ""))
      .pipe(z.string().min(10).max(13)),
  }),
  address: z.object({
    postalCode: z
      .string()
      .transform((value) => value.replace(/\D/g, ""))
      .pipe(z.string().length(8)),
    street: z.string().trim().min(1).max(150),
    number: z.string().trim().min(1).max(20),
    complement: z.string().trim().max(100).optional().default(""),
    district: z.string().trim().min(1).max(100),
    city: z.string().trim().min(1).max(100),
    state: z
      .string()
      .trim()
      .length(2)
      .transform((value) => value.toUpperCase()),
  }),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type PaymentPreference = {
  id: string;
  checkoutUrl: string;
  externalReference: string;
  status: "pending";
};
export type PaymentSummary = {
  id: string;
  status: string;
  statusDetail: string;
  externalReference: string | null;
};
export type ShippingQuote = {
  service: string;
  price: number;
  deliveryDays: number;
};

type MercadoPagoPreferenceResponse = {
  id: string;
  init_point: string;
  sandbox_init_point?: string;
};

type MercadoPagoPaymentResponse = {
  id: number | string;
  status: string;
  status_detail?: string;
  external_reference?: string | null;
};

function mercadoPagoToken() {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN?.trim();
  if (!token)
    throw new Error(
      "Mercado Pago ainda não configurado. Cadastre MERCADOPAGO_ACCESS_TOKEN no Netlify.",
    );
  return token;
}

function publicSiteUrl() {
  const candidate = (process.env.SITE_URL || process.env.URL || "").replace(
    /\/$/,
    "",
  );
  if (!candidate)
    throw new Error("Cadastre SITE_URL com o endereço público do site.");
  const url = new URL(candidate);
  if (url.protocol !== "https:" && url.hostname !== "localhost")
    throw new Error("SITE_URL precisa usar HTTPS.");
  return url.origin;
}

async function mercadoPagoRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`https://api.mercadopago.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${mercadoPagoToken()}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    signal: AbortSignal.timeout(15_000),
  });
  const body = (await response.json().catch(() => ({}))) as {
    message?: string;
    error?: string;
  } & T;
  if (!response.ok)
    throw new Error(
      body.message ||
        body.error ||
        `Mercado Pago respondeu com status ${response.status}.`,
    );
  return body;
}

export interface PaymentProvider {
  createPreference(input: CheckoutInput): Promise<PaymentPreference>;
  getPayment(id: string): Promise<PaymentSummary>;
}

export interface ShippingProvider {
  quote(
    postalCode: string,
    items: CheckoutInput["items"],
  ): Promise<ShippingQuote[]>;
}

export class MercadoPagoProvider implements PaymentProvider {
  async createPreference(input: CheckoutInput): Promise<PaymentPreference> {
    const products = input.items.map((item) => {
      const product = PRODUCT_CATALOG[item.productId];
      if (product?.minQuantity && item.quantity < product.minQuantity)
        throw new Error(`A variação ${product.title} exige no mínimo ${product.minQuantity} unidades.`);
      if (!product) throw new Error(`Produto inválido: ${item.productId}`);
      return {
        id: item.productId,
        title: product.title,
        currency_id: "BRL",
        quantity: item.quantity,
        unit_price: product.price,
      };
    });
    const subtotal = products.reduce(
      (sum, item) => sum + item.unit_price * item.quantity,
      0,
    );
    const shipping = subtotal >= 900 ? 0 : 24.9;
    if (shipping)
      products.push({
        id: "shipping",
        title: "Entrega padrão",
        currency_id: "BRL",
        quantity: 1,
        unit_price: shipping,
      });

    const siteUrl = publicSiteUrl();
    const externalReference = `AR-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`;
    const phone = input.customer.phone;
    const body = {
      items: products,
      payer: {
        name: input.customer.name,
        email: input.customer.email,
        phone: { area_code: phone.slice(0, 2), number: phone.slice(2) },
        identification: { type: "CPF", number: input.customer.cpf },
        address: {
          zip_code: input.address.postalCode,
          street_name: input.address.street,
          street_number: input.address.number,
        },
      },
      back_urls: {
        success: `${siteUrl}/pagamento?result=success`,
        pending: `${siteUrl}/pagamento?result=pending`,
        failure: `${siteUrl}/pagamento?result=failure`,
      },
      auto_return: "approved",
      notification_url: `${siteUrl}/api/payments/webhook`,
      external_reference: externalReference,
      statement_descriptor: "ARRECIFE",
      metadata: { order_reference: externalReference },
    };

    const preference = await mercadoPagoRequest<MercadoPagoPreferenceResponse>(
      "/checkout/preferences",
      {
        method: "POST",
        headers: { "X-Idempotency-Key": randomUUID() },
        body: JSON.stringify(body),
      },
    );
    const checkoutUrl =
      mercadoPagoToken().startsWith("TEST-") && preference.sandbox_init_point
        ? preference.sandbox_init_point
        : preference.init_point;
    if (!checkoutUrl)
      throw new Error("O Mercado Pago não retornou a URL do checkout.");
    return {
      id: preference.id,
      checkoutUrl,
      externalReference,
      status: "pending",
    };
  }

  async getPayment(id: string): Promise<PaymentSummary> {
    if (!/^\d+$/.test(id))
      throw new Error("Identificador de pagamento inválido.");
    const payment = await mercadoPagoRequest<MercadoPagoPaymentResponse>(
      `/v1/payments/${id}`,
    );
    return {
      id: String(payment.id),
      status: payment.status,
      statusDetail: payment.status_detail ?? "",
      externalReference: payment.external_reference ?? null,
    };
  }
}

export function validateMercadoPagoWebhook(input: {
  xSignature?: string;
  xRequestId?: string;
  dataId?: string;
  secret?: string;
}) {
  if (!input.xSignature || !input.xRequestId || !input.dataId || !input.secret)
    return false;
  const parts = Object.fromEntries(
    input.xSignature.split(",").map((part) => part.trim().split("=", 2)),
  );
  const timestamp = parts.ts;
  const received = parts.v1;
  if (!timestamp || !received || !/^[a-f0-9]{64}$/i.test(received))
    return false;
  const manifest = `id:${input.dataId.toLowerCase()};request-id:${input.xRequestId};ts:${timestamp};`;
  const expected = createHmac("sha256", input.secret)
    .update(manifest)
    .digest("hex");
  return timingSafeEqual(
    Buffer.from(received.toLowerCase(), "hex"),
    Buffer.from(expected, "hex"),
  );
}

export class LocalShippingProvider implements ShippingProvider {
  async quote(
    _postalCode: string,
    items: CheckoutInput["items"],
  ): Promise<ShippingQuote[]> {
    const subtotal = items.reduce(
      (sum, item) =>
        sum + (PRODUCT_CATALOG[item.productId]?.price ?? 0) * item.quantity,
      0,
    );
    return [
      {
        service: "Entrega padrão",
        price: subtotal >= 900 ? 0 : 24.9,
        deliveryDays: 8,
      },
    ];
  }
}

export const paymentProvider: PaymentProvider = new MercadoPagoProvider();
export const shippingProvider: ShippingProvider = new LocalShippingProvider();
