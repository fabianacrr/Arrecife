import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { checkoutSchema, validateMercadoPagoWebhook } from "./ecommerce";

describe("checkoutSchema", () => {
  it("normaliza CPF, telefone, CEP e UF", () => {
    const parsed = checkoutSchema.parse({
      items: [{ productId: "placa-feliz-natal-10", quantity: 1 }],
      customer: {
        name: "Maria Recife",
        email: "maria@example.com",
        cpf: "123.456.789-01",
        phone: "(81) 99999-9999",
      },
      address: {
        postalCode: "50000-000",
        street: "Rua do Sol",
        number: "10",
        district: "Centro",
        city: "Recife",
        state: "pe",
      },
    });
    expect(parsed.customer.cpf).toBe("12345678901");
    expect(parsed.customer.phone).toBe("81999999999");
    expect(parsed.address.postalCode).toBe("50000000");
    expect(parsed.address.state).toBe("PE");
  });
});

describe("validateMercadoPagoWebhook", () => {
  it("aceita uma assinatura HMAC válida e rejeita alteração", () => {
    const secret = "webhook-secret";
    const dataId = "123456";
    const requestId = "request-abc";
    const timestamp = "1704908010";
    const manifest = `id:${dataId};request-id:${requestId};ts:${timestamp};`;
    const signature = createHmac("sha256", secret)
      .update(manifest)
      .digest("hex");
    const input = {
      xSignature: `ts=${timestamp},v1=${signature}`,
      xRequestId: requestId,
      dataId,
      secret,
    };
    expect(validateMercadoPagoWebhook(input)).toBe(true);
    expect(validateMercadoPagoWebhook({ ...input, dataId: "654321" })).toBe(
      false,
    );
  });
});
