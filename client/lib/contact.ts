const DEFAULT_WHATSAPP_NUMBER = "5581991295006";
const whatsappNumber = String(
  import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER,
).replace(/\D/g, "");

export function whatsappUrl(message: string) {
  const destination = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "https://wa.me/";
  return `${destination}?text=${encodeURIComponent(message)}`;
}

export const hasDirectWhatsAppNumber = Boolean(whatsappNumber);
