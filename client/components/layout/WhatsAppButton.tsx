import { MessageSquare } from "lucide-react";
import { whatsappUrl } from "@/lib/contact";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl("Olá, vim pelo site da ArRECIFE e gostaria de mais informações.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a ArRECIFE pelo WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-forest px-6 py-4 text-cream shadow-[0_8px_16px_rgba(0,0,0,0.13)] transition-transform hover:scale-105"
    >
      <MessageSquare className="h-6 w-6" strokeWidth={2} />
      <span className="hidden font-sans text-sm font-semibold sm:inline">
        Fale Conosco
      </span>
    </a>
  );
}
