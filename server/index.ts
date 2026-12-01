import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  checkoutSchema,
  paymentProvider,
  shippingProvider,
  validateMercadoPagoWebhook,
} from "./ecommerce";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  app.post("/api/shipping/quote", async (req, res) => {
    const parsed = checkoutSchema
      .pick({ address: true, items: true })
      .safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ error: "Dados de frete inválidos" });
    res.json({
      quotes: await shippingProvider.quote(
        parsed.data.address.postalCode,
        parsed.data.items,
      ),
    });
  });

  app.post("/api/checkout/preferences", async (req, res) => {
    const parsed = checkoutSchema.safeParse(req.body);
    if (!parsed.success)
      return res
        .status(400)
        .json({
          error: "Dados de checkout inválidos",
          details: parsed.error.flatten(),
        });
    try {
      return res
        .status(201)
        .json(await paymentProvider.createPreference(parsed.data));
    } catch (error) {
      return res
        .status(503)
        .json({
          error:
            error instanceof Error ? error.message : "Pagamento indisponível",
        });
    }
  });

  app.get("/api/payments/:id", async (req, res) => {
    try {
      return res.json(await paymentProvider.getPayment(req.params.id));
    } catch (error) {
      return res
        .status(503)
        .json({
          error:
            error instanceof Error
              ? error.message
              : "Não foi possível consultar o pagamento",
        });
    }
  });

  app.post("/api/payments/webhook", async (req, res) => {
    const dataId = String(req.query["data.id"] ?? req.body?.data?.id ?? "");
    const valid = validateMercadoPagoWebhook({
      xSignature: req.header("x-signature") ?? undefined,
      xRequestId: req.header("x-request-id") ?? undefined,
      dataId,
      secret: process.env.MERCADOPAGO_WEBHOOK_SECRET,
    });
    if (!valid)
      return res.status(401).json({ error: "Assinatura do webhook inválida" });
    if (req.body?.type !== "payment")
      return res.status(200).json({ received: true, ignored: true });
    try {
      const payment = await paymentProvider.getPayment(dataId);
      console.info("Mercado Pago payment update", {
        id: payment.id,
        status: payment.status,
        externalReference: payment.externalReference,
      });
      return res.status(200).json({ received: true });
    } catch (error) {
      console.error(
        "Mercado Pago webhook lookup failed",
        error instanceof Error ? error.message : error,
      );
      return res.status(503).json({ error: "Falha ao consultar pagamento" });
    }
  });

  return app;
}
